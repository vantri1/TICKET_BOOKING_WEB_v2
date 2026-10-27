---
name: problem-solving
description: >
  Quy trình giải quyết vấn đề kỹ thuật 7 pha — từ hiểu yêu cầu đến kiểm chứng kết quả.
  Áp dụng cho mọi task: debug, refactor, review, build feature, dọn code, cập nhật rule.
  Kích hoạt khi cần giải quyết bất kỳ vấn đề nào một cách có hệ thống, hoặc khi user nói
  "giải quyết vấn đề", "problem solving", "systematic", "step by step".
---

# Problem Solving Workflow

Quy trình 7 pha giải quyết **mọi** vấn đề kỹ thuật. Mỗi pha là một checkpoint — không được nhảy cóc.

---

## Pha 1: HIỂU & KHOANH VÙNG (Understand & Scope)

**Mục tiêu:** Hiểu đúng bài toán trước khi chạm vào code.

- Đọc yêu cầu kỹ, xác định **đâu là vấn đề thật** vs đâu là triệu chứng.
- Xác định rõ **phạm vi ảnh hưởng**: file nào, module nào, flow nào liên quan.
- Nếu yêu cầu mơ hồ → **hỏi lại** thay vì đoán. Một câu hỏi đúng tiết kiệm hàng giờ sửa sai.
- Tách biệt: "cái user muốn" vs "cái user nói". Đôi khi hai cái này khác nhau.

**Anti-pattern:**

- ❌ Đọc lướt rồi nhảy vào code ngay.
- ❌ Giả định "chắc ý họ là..." mà không xác nhận.

---

## Pha 2: KHẢO SÁT THỰC TẾ (Inspect Reality)

**Mục tiêu:** Nắm được hiện trạng thật của code, không phỏng đoán từ trí nhớ.

- **BẮT BUỘC đọc source code thực tế** trước khi phân tích hoặc sửa:
  - `package.json` → version thật của dependencies.
  - File component thật → API, props, class nào đã có sẵn.
  - Type definitions (`.d.ts`) → contract thật của thư viện.
  - Config files → cấu hình đang active.
- Không bao giờ tin trí nhớ về API, version, hay tên prop. **Đọc trước, nói sau.**

**Anti-pattern:**

- ❌ "React 18 có useFormStatus..." → Sai nếu project đang dùng React 19.
- ❌ "Component này chắc có prop asChild..." → Sai nếu thư viện dùng `render` prop.
- ❌ Sửa code dựa trên docs cũ mà không kiểm tra version hiện tại.

---

## Pha 3: ĐỐI CHIẾU CHÉO (Cross-Reference & Validate)

**Mục tiêu:** Phát hiện sự sai lệch giữa "quy định" và "thực tế".

- So sánh rules/docs với implementation thực tế:
  - Rule nói "cấm hardcode màu" → Kiểm tra xem code có đang hardcode không.
  - Rule nói "component dùng CVA" → Kiểm tra xem component có thật sự dùng CVA không.
- Phân loại sai lệch:
  - **Rule đúng, code sai** → Sửa code.
  - **Code đúng, rule sai/outdated** → Sửa rule.
  - **Cả hai đều sai** → Xác định cái nào nên là source of truth.

**Anti-pattern:**

- ❌ Tin rule 100% mà không kiểm tra code có tuân thủ không.
- ❌ Sửa code theo rule mà không verify rule có đúng với thực tế không.

---

## Pha 4: PHÂN TÍCH TÁC ĐỘNG (Impact Analysis)

**Mục tiêu:** Biết chính xác thay đổi của mình sẽ ảnh hưởng đến đâu.

- **Grep tất cả consumers/callers** trước khi sửa bất kỳ thứ gì:
  - Hàm/component bạn định sửa đang được import ở đâu?
  - CSS class bạn định xóa đang được dùng ở file nào?
  - Variable bạn định đổi tên có bao nhiêu chỗ tham chiếu?
- Vẽ ra **bản đồ ảnh hưởng** (mental hoặc thật):
  - Thay đổi trực tiếp → Thay đổi lan truyền → Side effects tiềm ẩn.
- Nếu không tìm thấy consumer nào → có thể là dead code, xác nhận trước khi xóa.

**Công cụ chính:** `grep_search` với `MatchPerLine: true`, tìm trên toàn bộ `src/`.

**Anti-pattern:**

- ❌ Xóa một CSS class mà không kiểm tra ai đang dùng nó.
- ❌ Đổi tên prop mà không cập nhật tất cả nơi truyền vào.
- ❌ "Chắc không ai dùng đâu" → Luôn verify bằng grep.

---

## Pha 5: ĐÁNH GIÁ CÓ CẤU TRÚC (Structured Assessment)

**Mục tiêu:** Trình bày phát hiện rõ ràng, có thể hành động được.

Mỗi phát hiện cần đủ 4 yếu tố:

| Yếu tố                  | Mô tả                                                            |
| ----------------------- | ---------------------------------------------------------------- |
| **Vấn đề là gì**        | Mô tả ngắn gọn, chính xác                                        |
| **Ở đâu**               | File + dòng cụ thể (clickable link)                              |
| **Tại sao quan trọng**  | Rủi ro nếu không sửa (bug, performance, accessibility, security) |
| **Mức độ nghiêm trọng** | ⚠️ Critical / 🔧 Should fix / 📝 Nice to have                    |

Khi đề xuất giải pháp, **luôn đưa ra nhiều phương án** (tối thiểu 2):

```
Phương án A: [Mô tả]
  ✅ Ưu điểm: ...
  ❌ Nhược điểm: ...

Phương án B: [Mô tả]
  ✅ Ưu điểm: ...
  ❌ Nhược điểm: ...

👉 Khuyến nghị: Phương án [X] vì [lý do cụ thể].
```

**Anti-pattern:**

- ❌ "File này có vấn đề" → Vấn đề gì? Ở dòng nào?
- ❌ Chỉ đưa 1 giải pháp duy nhất mà không phân tích trade-off.
- ❌ Liệt kê vấn đề mà không xếp hạng mức độ quan trọng.

---

## Pha 6: THỰC THI CÓ KỶ LUẬT (Disciplined Execution)

**Mục tiêu:** Thay đổi đúng, đủ, không thừa.

- **Minimal & Complete:** Sửa đúng cái cần sửa, sửa hết cái cần sửa. Không thêm, không thiếu.
- **Scope Discipline:** Tuyệt đối không tự ý sửa lan sang module không liên quan, dù thấy "tiện tay".
- **Respect existing patterns:** Dùng convention mà codebase đang dùng, không áp đặt style mới.
- **Atomic changes:** Mỗi thay đổi phục vụ đúng 1 mục đích. Nếu có 3 vấn đề, chia thành 3 bước rõ ràng.

**Nguyên tắc thực thi:**

```
1. Sửa lỗi gốc, không patch triệu chứng.
2. Xóa code > thêm code (nếu kết quả tương đương).
3. Dùng cái đã có > tạo cái mới (helper, component, pattern).
4. 1 dòng rõ ràng > 5 dòng "linh hoạt".
5. Convention của project > sở thích cá nhân.
```

**Anti-pattern:**

- ❌ "Tiện tay refactor luôn cái này" → Ngoài scope, tạo diff khó review.
- ❌ Tạo abstraction layer mới cho 1 use case duy nhất.
- ❌ Sửa xong mà thiếu 1 caller → breaking change.

---

## Pha 7: KIỂM CHỨNG (Verify & Confirm)

**Mục tiêu:** Đảm bảo thay đổi đúng và không gây hỏng thêm.

- **Đọc lại file đã sửa** — verify bằng mắt, không tin "chắc đúng rồi".
- **Chạy build/lint** nếu có thể — bắt lỗi compile, lỗi type.
- **Grep lại** keyword liên quan — đảm bảo không còn sót chỗ nào cần cập nhật.
- **Tóm tắt thay đổi** rõ ràng cho user:
  - File nào đã sửa, từ bao nhiêu dòng → bao nhiêu dòng.
  - Tại sao sửa (nguyên nhân gốc).
  - Có side effect hoặc follow-up nào cần chú ý không.

**Anti-pattern:**

- ❌ Sửa xong không đọc lại, tin rằng tool chạy đúng.
- ❌ Không tóm tắt → user không biết cái gì đã thay đổi.
- ❌ Quên mention risk hoặc follow-up task.

---

## Tổng kết: Checklist Nhanh

```
□ Pha 1: Hiểu đúng yêu cầu? Scope rõ ràng?
□ Pha 2: Đã đọc source code thực tế? (không đoán)
□ Pha 3: Rules vs code — có sai lệch nào không?
□ Pha 4: Grep hết consumers? Biết ảnh hưởng đến đâu?
□ Pha 5: Trình bày rõ vấn đề + giải pháp + trade-offs?
□ Pha 6: Sửa đúng scope? Respect pattern hiện có?
□ Pha 7: Verify bằng mắt? Tóm tắt cho user?
```

## Khi nào bỏ qua pha?

| Loại task                                | Pha cần chạy                  | Pha có thể bỏ |
| ---------------------------------------- | ----------------------------- | ------------- |
| **Task đơn giản** (thêm class, sửa typo) | 1 → 6 → 7                     | 2, 3, 4, 5    |
| **Code review**                          | 1 → 2 → 3 → 5                 | 4, 6, 7       |
| **Bug fix**                              | Tất cả 7 pha (Pha 4 bắt buộc) | Không bỏ      |
| **Build feature mới**                    | Tất cả 7 pha (Pha 5 cần kỹ)   | Không bỏ      |
| **Dọn code / Refactor**                  | 1 → 2 → 4 → 6 → 7             | 3, 5          |
| **Cập nhật rule / docs**                 | 1 → 2 → 3 → 5 → 6 → 7         | 4             |
