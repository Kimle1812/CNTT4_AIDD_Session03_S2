# Nhật ký bài S2

## Trước khi giao

Câu người mới có thể hỏi:
- Việc nhỏ cần thêm là gì và phạm vi tệp nào được phép sửa?
- Có cần thêm test mới hay chỉ chạy test hiện có?
- Đầu ra trên ứng dụng nên hiển thị ở báo cáo nào?
- Dữ liệu đầu vào nào để kiểm tra việc đã xong/chưa xong?
- Có được sửa tệp test cũ hoặc ban_luu.txt không?

Chị Linh trả lời (đóng vai): Thêm thông tin nhỏ nhưng rõ ràng vào báo cáo tuần: đếm tất cả việc chưa xong và ghi dòng cuối `Đang mở: N`. Không sửa test cũ, không sửa `ban_luu.txt`, dùng test mới nếu cần. Giữ nguyên các lệnh cũ và báo cáo riêng.

## Yêu cầu

Mục tiêu: Thêm dòng tổng số việc đang mở vào cuối báo cáo tuần của ứng dụng Todo.

Bối cảnh: Repo todo-s2 đang có báo cáo tuần, báo cáo riêng và 4 test gốc. Việc này là tính năng độc lập, không trùng các yêu cầu trong ngân hàng bài.

Ràng buộc: Chỉ thay đổi mã nguồn/test mới; không sửa test cũ; không sửa `ban_luu.txt`; báo cáo hiện có và lệnh CLI cũ phải tiếp tục chạy; mỗi bước được kiểm bằng test, diff và chạy ứng dụng; tối đa 4 lượt gửi.

Tiêu chí hoàn thành: `src/report.js` có hàm đếm việc `done === false`, `weeklyReport` ghi dòng cuối `Đang mở: N`, báo cáo mẫu cho 7 việc hiển thị `Đang mở: 6`, test cũ vẫn đạt, có test mới đạt, diff đúng phạm vi, `git status` sạch sau commit.

## Bước 1

Lời báo của agent:
> Đã nhận yêu cầu. Thêm hàm `openCount(tasks)` vào module báo cáo, xuất hàm để module/test có thể gọi, và nối dòng `Đang mở: N` vào cuối báo cáo tuần. Thêm một test mới; không chỉnh sửa test cũ.

Nguồn | Lệnh | Kết quả thật | Quyết định
|---|---|---|---|
| Test | `npm test` | `# tests 5`, `# pass 5`, `# fail 0` | Đạt |
| Diff | `git diff --stat; git diff -- src/report.js test/open-count.test.js nhat_ky.md` | Chỉ mã báo cáo và test mới/thêm nhật ký; test cũ không đổi; `ban_luu.txt` không đổi | Đạt |
| Ứng dụng cũ | `node src/app.js 2026-12-11` | In báo cáo tuần đầy đủ và dòng cuối `Đang mở: 6` | Đạt |
| Ứng dụng cũ | `node src/app.js 2026-12-11 Nam` | In báo cáo riêng của Nam; quá hạn và phần sắp đến hạn vẫn chạy bình thường | Đạt |

## Sau khi duyệt

Quyết định: duyệt Bước 1 vì test, diff và cả hai lệnh ứng dụng đều đạt. Không sửa tệp test cũ; `ban_luu.txt` không thay đổi.

Dòng cuối ghi số lượt gửi: 1
