/**
 * Apps Script nhận kết quả từ trang kiểm tra và ghi vào Google Sheets.
 * Cột A-E: Họ và tên | Lớp | Điểm | Thời gian | Ngày làm bài
 */
const SPREADSHEET_ID = "1faqsSQpBCGswp5Zz2547lt2GAeoAXgGVN0zKYKh1NpQ";
const SHEET_NAME = ""; // Để trống để ghi vào trang tính đầu tiên; hoặc điền đúng tên tab.

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || "{}");
    const name = String(data.name || "").trim();
    const className = String(data.className || "").trim();
    const score = Number(data.score);
    const duration = String(data.time || "").trim();
    const submittedAt = data.date ? new Date(data.date) : new Date();

    if (!name || !className || !Number.isFinite(score) || !duration) {
      throw new Error("Thiếu dữ liệu bắt buộc.");
    }

    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = SHEET_NAME
      ? ss.getSheetByName(SHEET_NAME)
      : ss.getSheets()[0];

    if (!sheet) throw new Error("Không tìm thấy trang tính đích.");

    // Lưu ngày theo múi giờ Việt Nam; thời gian làm bài theo dạng mm:ss.
    const dateText = Utilities.formatDate(
      submittedAt,
      "Asia/Ho_Chi_Minh",
      "dd/MM/yyyy HH:mm:ss"
    );

    sheet.appendRow([name, className, score, duration, dateText]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
