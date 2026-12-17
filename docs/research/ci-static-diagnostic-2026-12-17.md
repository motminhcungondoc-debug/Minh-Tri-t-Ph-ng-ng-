# Báo cáo chẩn đoán tĩnh GitHub Actions — 17/12/2026

## Phạm vi và phương pháp

- Repository: `motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-`.
- Ref kiểm tra: `main`.
- Commit gốc: `60c2f2fe3e225696c351b7ecbe69d74acf08d506`.
- Thư mục: `.github/workflows/`.
- Phương pháp: đọc danh sách thư mục và nội dung YAML trực tiếp; kiểm tra tĩnh tên workflow, trigger, `runs-on`, `jobs`, `steps` và cấu trúc thụt dòng.
- Không chạy workflow, không kích hoạt runner, không gọi API dispatch/rerun và không kiểm tra PR #74.

## Kết quả kiểm kê

Tại commit `60c2f2fe3e225696c351b7ecbe69d74acf08d506`, thư mục `.github/workflows/` có đúng một tệp:

| Workflow | Tên hiển thị | Runner | Trigger |
|---|---|---|---|
| `daily-google-trends.yml` | Daily Vietnam search trends | `ubuntu-latest` | `schedule`, `workflow_dispatch` |

### 1. Runner

Job `refresh-trends` khai báo:

```yaml
runs-on: ubuntu-latest
```

Đây là nhãn runner GitHub-hosted tiêu chuẩn. Không thấy `self-hosted` hoặc nhãn runner tùy chỉnh trong workflow duy nhất này.

### 2. Điều kiện kích hoạt

```yaml
on:
  schedule:
    - cron: "0 23 * * *"
  workflow_dispatch:
```

- `schedule`: 23:00 UTC mỗi ngày, tương đương 06:00 ngày kế tiếp theo giờ Việt Nam (UTC+7).
- `workflow_dispatch`: cho phép khởi chạy thủ công từ giao diện/API GitHub Actions.
- Không thấy trigger `push`, `pull_request` hoặc `workflow_call` trong tệp này.

### 3. Kiểm tra cấu trúc `steps`

Job `refresh-trends` có `steps` được khai báo thành danh sách gồm:
1. `actions/checkout@v4`, với `ref: release/public-review-2026-12-11-v2`.
2. Bước Python lấy Google Trends RSS và tạo digest.
3. Bước cấu hình Git và commit/push dữ liệu thay đổi.

Vì vậy, `steps` không phải `null`, không phải trường bỏ trống và không phải một scalar. Cấu trúc danh sách và mức thụt dòng của các bước được thể hiện rõ trong YAML đã đọc.

### 4. Các quyền và lưu ý cấu hình liên quan

- Workflow khai báo `permissions: contents: write`.
- Job checkout nhánh `release/public-review-2026-12-11-v2`, không phải `main`.
- Bước cuối có lệnh `git push`; do đó workflow phụ thuộc quyền ghi nội dung của token checkout và chính sách repository.
- Đây là các điều kiện cấu hình cần lưu ý khi điều tra lỗi push. Chúng không chứng minh có lỗi cú pháp hoặc lỗi runner.

## Kết luận

**STATIC RESULT: PASS — trong phạm vi một workflow trên main.**

- Số workflow tìm thấy: 1.
- Runner: `ubuntu-latest`.
- Trigger: `schedule` và `workflow_dispatch`.
- `steps: null`: không phát hiện; `steps` là danh sách có các phần tử.
- Lỗi YAML làm GitHub từ chối khởi tạo job ngay từ cấu trúc `steps`: không phát hiện qua kiểm tra tĩnh.
- Không có cơ sở để kết luận lỗi runner PR #74 được giải quyết hoặc tái hiện từ workflow này.

## Giới hạn xác minh

Đây là kiểm tra tĩnh bằng việc đọc nội dung và cấu trúc, không phải chạy parser YAML chính thức, không phải GitHub workflow validation và không phải thực thi job. Báo cáo không khẳng định mọi workflow trên các nhánh khác đều giống `main`. PR #74 và nhánh của PR #74 nằm ngoài phạm vi.

## Nguồn

- Workflow: https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/blob/main/.github/workflows/daily-google-trends.yml
- Commit main được kiểm tra: https://github.com/motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-/commit/60c2f2fe3e225696c351b7ecbe69d74acf08d506
