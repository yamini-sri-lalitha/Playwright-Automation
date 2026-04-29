const ExcelJS = require('exceljs');
const { test, expect } = require("@playwright/test");
let output = { row: -1, column: -1 };
//to replace the text with other test in excel 
async function Writeexcelfile(searchtext, Replacetext, change, filepath) {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filepath);
    const worksheet = workbook.getWorksheet("Sheet1");
    Readexcelfile(worksheet, searchtext);
    const cell = worksheet.getCell(output.row, output.column + change.colnum);
    cell.value = Replacetext;
    await workbook.xlsx.writeFile(filepath);

}

async function Readexcelfile(worksheet, searchtext) {

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value == searchtext) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });
}
//Writeexcelfile("Mango",350,{rownum:0,colnum:2},"D:\\Excelfile.xlsx");

test("Download and upload excel validation", async ({ page }) => {
    const updatevalue = "350";
    const textsearch = "Mango";
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const [download] = await Promise.all([
        page.waitForEvent("download"),
        page.click("#downloadButton")
    ]);
    const filePath = "C:\\Users\\HP\\Downloads\\download.xlsx";
    await Writeexcelfile(textsearch, updatevalue, { rownum: 0, colnum: 2 }, "C:\\Users\\HP\\Downloads\\download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:\\Users\\HP\\Downloads\\download.xlsx");
    const textlocator = page.getByText(textsearch);
    const desiredrow =await page.getByRole('row').filter({ hasText: textsearch });
    await expect(desiredrow.locator("#cell-4-undefined")).toContainText(updatevalue);


})

