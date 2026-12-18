# Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)

> **Nhóm chuyên môn:** Chiến lược CEO, Quản trị & Khởi nghiệp | **Kho độc lập:** `vbc-official/ceo-pricing-power-repositioning` | **Giấy phép:** MIT

Lộ trình nâng cấp định vị thương hiệu từ cạnh tranh giá rẻ sang định vị giá trị cao, thiết kế cấu trúc gói sản phẩm theo giá trị cảm nhận (Value-based Pricing) để tăng biên lợi nhuận mà không làm sụt giảm doanh số.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Sản phẩm chất lượng tốt nhưng doanh nghiệp đang bị kẹt ở phân khúc giá thấp và phải liên tục khuyến mãi mới bán được hàng.
- Chi phí đầu vào, nhân sự và quảng cáo tăng cao khiến biên lợi nhuận mỏng, bắt buộc phải tăng giá bán.
- Chuẩn bị ra mắt dòng sản phẩm/dịch vụ cao cấp hơn hoặc tái định vị sau khi nâng cấp chất lượng.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ceo-pricing-power-repositioning` để thực hiện: Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tái định vị thương hiệu và nâng sức mạnh định giá (Pricing Power)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Chiến lược định giá dựa trên giá trị (Value-Based Pricing) thay cho định giá cộng chi phí (Cost-Plus Pricing).
- Nguyên tắc tâm lý học định giá (Price Anchoring, Good-Better-Best Packaging, Decoy Effect).
- Quy định pháp luật về niêm yết giá, khuyến mại và cạnh tranh lành mạnh (Luật Giá 2023, Luật Cạnh tranh 2018).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Cơ cấu giá & Biên lợi nhuận hiện tại** | Giá bán trung bình, giá vốn, tỷ lệ chiết khấu thực tế và biên lợi nhuận từng SKU/gói dịch vụ. |
| **Dữ liệu giá đối thủ & Phân khúc thị trường** | Mặt bằng giá của đối thủ trực tiếp và phân khúc cao cấp hơn mà công ty hướng tới. |
| **Khảo sát giá trị khách hàng (WTP)** | Mức sẵn sàng chi trả của khách hàng và những yếu tố khách hàng đánh giá cao nhất. |
| **Tài sản thương hiệu & Điểm chạm khách hàng** | Bao bì, website, đội ngũ bán hàng, dịch vụ hậu mãi và câu chuyện thương hiệu hiện tại. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Cơ cấu giá & Biên lợi nhuận hiện tại": "<Giá bán trung bình, giá vốn, tỷ lệ chiết khấu th>",
  "Dữ liệu giá đối thủ & Phân khúc thị trường": "<Mặt bằng giá của đối thủ trực tiếp và phân khúc >",
  "Khảo sát giá trị khách hàng (WTP)": "<Mức sẵn sàng chi trả của khách hàng và những yếu>",
  "Tài sản thương hiệu & Điểm chạm khách hàng": "<Bao bì, website, đội ngũ bán hàng, dịch vụ hậu m>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Đo lường độ co giãn giá và Giá trị kinh tế thực (EVC)
  - Tính toán Giá trị kinh tế thực (Economic Value to Customer) mà sản phẩm tạo ra cho khách hàng (tiết kiệm thời gian, tăng doanh thu, giảm rủi ro) so với phương án thay thế.
  - Phân tích dữ liệu bán hàng quá khứ xem phân khúc khách hàng nào ít nhạy cảm về giá nhất nhưng mang lại lợi nhuận cao nhất.

### Bước 2: Tái thiết kế định vị giá trị và Tín hiệu thương hiệu (Brand Signals)
  - Nâng cấp toàn bộ điểm chạm tương xứng với mức giá mới: bao bì, giao diện, quy trình tư vấn chuyên gia, chế độ bảo hành/cam kết kết quả.
  - Xây dựng câu chuyện định vị mới tập trung vào Kết quả & Đẳng cấp thay vì nói về Tính năng & Giá rẻ.

### Bước 3: Thiết kế cấu trúc gói giá 3 tầng (Good - Better - Best)
  - Xây dựng 3 gói sản phẩm/dịch vụ rõ ràng: Gói Cơ bản (giữ chân khách nhạy cảm giá), Gói Tiêu chuẩn (tối ưu lợi nhuận - mục tiêu bán chính), Gói Cao cấp (mỏ neo giá - Price Anchor).
  - Sử dụng các giá trị gia tăng chi phí thấp nhưng giá trị cảm nhận cao (báo cáo riêng, hỗ trợ ưu tiên, bảo hành mở rộng) cho gói cao cấp.

### Bước 4: Thực thi lộ trình tăng giá có kiểm soát (Grandfathering & Testing)
  - Thử nghiệm mức giá mới trên tệp khách hàng mới trước khi áp dụng cho toàn bộ thị trường.
  - Áp dụng chính sách ưu đãi chuyển tiếp (Grandfathering) hoặc tặng thêm giá trị tương xứng cho khách hàng cũ trung thành khi thông báo điều chỉnh giá.

### Bước 5: Huấn luyện đội ngũ bán hàng và đo lường tác động sau tăng giá
  - Đào tạo đội ngũ Sales cách xử lý từ chối về giá, cấm tuyệt đối việc tự ý giảm giá để chốt đơn nhanh.
  - Theo dõi sát 3 chỉ số trong 60 ngày: Biên lợi nhuận gộp tuyệt đối, Tỷ lệ chuyển đổi (Win Rate) và Tỷ lệ giữ chân khách hàng.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Tác động đòn bẩy của giá: Với doanh nghiệp có biên lợi nhuận ròng 10%, việc tăng giá bán 5% (giữ nguyên sản lượng) có thể làm tăng lợi nhuận ròng lên tới 50%.
- Quy tắc 3 gói (Tiered Pricing): Gói Cao cấp (Best) thường định giá cao hơn gói Tiêu chuẩn (Better) từ 1.5x đến 2.5x để tạo hiệu ứng mỏ neo.
- Công thức Giá trị định giá: Giá bán mục tiêu = Giá tham chiếu đối thủ + (50% đến 70% Giá trị khác biệt tăng thêm).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Tăng giá bán nhưng không nâng cấp trải nghiệm, bao bì hay dịch vụ đi kèm khiến khách hàng cảm thấy bị 'chặt chém'.
- [!] Chưa thay đổi tư duy của đội ngũ bán hàng, dẫn đến Sales vẫn xin sếp giảm giá 10-20% theo thói quen cũ.
- [!] Tăng giá đột ngột cho khách hàng cũ mà không báo trước hoặc không có lý do nâng cấp giá trị thuyết phục.

### Checklist đầu ra bắt buộc
- [ ] Báo cáo phân tích Giá trị kinh tế khách hàng (EVC) và độ nhạy cảm giá.
- [ ] Bảng cấu trúc 3 gói sản phẩm/dịch vụ (Good - Better - Best) kèm bảng giá mới.
- [ ] Kế hoạch nâng cấp điểm chạm thương hiệu và bộ kịch bản Sales xử lý từ chối về giá.
- [ ] Thông báo điều chỉnh giá & chính sách chuyển tiếp dành cho khách hàng hiện hữu.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ceo-pricing-power-repositioning.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ceo-pricing-power-repositioning` (Windows) hoặc `~/.gemini/config/plugins/ceo-pricing-power-repositioning` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ceo-pricing-power-repositioning/` vào `.agents/skills/ceo-pricing-power-repositioning` hoặc `.claude/skills/ceo-pricing-power-repositioning`.

### Cấu trúc tệp trong Repository
```text
ceo-pricing-power-repositioning/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ceo-pricing-power-repositioning/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
