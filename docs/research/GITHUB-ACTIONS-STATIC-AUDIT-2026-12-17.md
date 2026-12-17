# Kiểm tra tĩnh GitHub Actions — 17/12/2026

**Phạm vi:** chỉ đọc cấu hình trong .github/workflows trên nhánh phát hành ổn định. Không chạy workflow, không khởi tạo runner, không thao tác PR #74.

- Repository: motminhcungondoc-debug/Minh-Tri-t-Ph-ng-ng-
- Nhánh cơ sở: release/public-review-2026-12-11-v2
- Commit cơ sở khi tạo nhánh nội dung: c5df1cb55286a06a952f59a1a7288f0bcfe898c3
- Thư mục được đọc: .github/workflows/
- Số workflow tìm thấy: 5

## 1. Bảng workflow, runner và điều kiện kích hoạt

| Tệp | Runner | Điều kiện kích hoạt |
| --- | --- | --- |
| build-nom-font-subset.yml | ubuntu-latest | push vào feature/han-nom-research-library-v0.1 khi một trong các đường dẫn được khai báo thay đổi; workflow_dispatch. |
| daily-google-trends.yml | ubuntu-latest | schedule cron 0 23 * * * (UTC); workflow_dispatch. |
| mobile-browser-qa.yml | ubuntu-latest | push vào feature/han-nom-research-library-v0.1 theo path filters; pull_request theo path filters; workflow_dispatch. |
| public-site-build.yml | ubuntu-latest | pull_request theo path filters; push vào release/public-review-2026-12-11-v2 theo path filters; workflow_dispatch. |
| validate-preview.yml | ubuntu-latest | push vào feature/han-nom-research-library-v0.1 theo path filters; pull_request theo path filters; không khai báo workflow_dispatch. |

## 2. Chi tiết trigger và path filters

### build-nom-font-subset.yml

- push.branches: feature/han-nom-research-library-v0.1
- push.paths: preview-site/data/han-dictionary.json; preview-site/data/nom-dictionary.json; scripts/build-nom-font-subset.py; .github/workflows/build-nom-font-subset.yml
- workflow_dispatch: có
- job: build-font-subsets
- runs-on: ubuntu-latest
- steps: danh sách các bước checkout, cài font/tool, tạo subset và commit asset.

### daily-google-trends.yml

- schedule: cron 0 23 * * * (UTC), tương ứng 06:00 ngày kế tiếp theo giờ Việt Nam UTC+7.
- workflow_dispatch: có
- job: refresh-trends
- runs-on: ubuntu-latest
- steps: danh sách bước lấy Google Trends RSS, dựng digest và commit/push dữ liệu.
- Lưu ý vận hành: workflow này có quyền contents: write và tự push vào nhánh release/public-review-2026-12-11-v2. Đây là hành vi được ghi trực tiếp trong cấu hình; báo cáo này không chạy thử và không thay đổi quyền.

### mobile-browser-qa.yml

- push.branches: feature/han-nom-research-library-v0.1
- push.paths: public-site/research/**; public-site/shared/research-shell.*; public-site/sw.js; scripts/build-public-site.mjs; scripts/test-public-research-navigation.mjs; scripts/test-report-sessions.mjs; preview-site/**; minh-triet-phuong-dong/**; src/**; data/**; scripts/test-mobile-preview.mjs; .github/workflows/mobile-browser-qa.yml
- pull_request.paths: các nhóm đường dẫn được khai báo trong tệp; danh sách pull_request không hoàn toàn giống danh sách push.
- workflow_dispatch: có
- job: mobile-browser
- runs-on: ubuntu-latest
- steps: checkout, Node 22, Playwright/Chromium, font CJK, dựng trang và kiểm thử browser; upload screenshot khi always().

### public-site-build.yml

- pull_request.paths: public-site/**; public-site/release.json; preview-site/**; minh-triet-phuong-dong/**; data/catalog/**; data/questionnaires/**; src/calendar/**; src/human-understanding/**; các script validate/build/test được khai báo; GEMINI.md; .gemini/**; .geminiignore; một số docs và .github/workflows/public-site-build.yml.
- push.branches: release/public-review-2026-12-11-v2
- push.paths: public-site/**; public-site/release.json; preview-site/**; minh-triet-phuong-dong/**; data/catalog/**; data/questionnaires/**; src/calendar/**; src/human-understanding/**; các script validate được khai báo; .github/workflows/public-site-build.yml.
- workflow_dispatch: có
- job: build-and-validate
- runs-on: ubuntu-latest
- steps: validate preview, provenance/content, workshop, assemble allowlisted public output, privacy validation và static smoke test.
- Chú thích trong tệp nêu pull request chỉ assemble/validate; chỉ push lên nhánh release mới đi theo luồng publish qua host được kết nối. Không thực hiện push/deploy trong lần kiểm tra này.

### validate-preview.yml

- push.branches: feature/han-nom-research-library-v0.1
- push.paths: preview-site/**; scripts/validate-preview.mjs; tests/**; .github/workflows/validate-preview.yml
- pull_request.paths: cùng nhóm đường dẫn nêu trong tệp
- workflow_dispatch: không có
- job: validate
- runs-on: ubuntu-latest
- steps: danh sách lệnh Node để validate preview/content và chạy unit tests.

## 3. Kết luận cấu hình tĩnh

- Cả 5 workflow đều khai báo runs-on: ubuntu-latest. Không thấy self-hosted hoặc nhãn runner tùy chỉnh trong các tệp đã đọc.
- Cả 5 job đều có khối steps dạng danh sách; không thấy steps: null, steps rỗng hoặc steps bị bỏ trống.
- Cấu trúc YAML nhìn bằng mắt có thụt lề và cấu trúc mapping/list nhất quán; không phát hiện lỗi cú pháp hiển nhiên có thể khiến GitHub từ chối khởi tạo job.
- Đây là kết luận rà soát tĩnh theo nội dung tệp, không phải kết quả chạy YAML linter hoặc GitHub Actions. Không khẳng định runner đã được cấp hay job có thể được thực thi.
- Cấu hình runner trong các workflow này không cho thấy một loại runner đặc biệt; nếu job không khởi tạo được thì cần phân biệt lỗi cấp quyền/khả dụng Actions ở cấp repository/account với lỗi cú pháp YAML. Founder tự xử lý phần cấp runner như đã chỉ thị.

## 4. Phạm vi không thực hiện

- Không đọc lại hoặc thay đổi PR #74.
- Không chạy workflow, không rerun job, không yêu cầu runner.
- Không sửa .github/workflows.
- Không merge, không deploy Render, không thay đổi branch production.


## 5. Phụ lục — path filters nguyên văn theo từng trigger

Các mục dưới đây ghi đầy đủ các path filters đã đọc trực tiếp; wildcard được giữ nguyên như trong YAML.

### build-nom-font-subset.yml

- push.branches: feature/han-nom-research-library-v0.1
- push.paths:
  - preview-site/data/han-dictionary.json
  - preview-site/data/nom-dictionary.json
  - scripts/build-nom-font-subset.py
  - .github/workflows/build-nom-font-subset.yml
- workflow_dispatch: có.

### daily-google-trends.yml

- schedule.cron: 0 23 * * * (UTC).
- workflow_dispatch: có.
- Không khai báo push hoặc pull_request.

### mobile-browser-qa.yml

- push.branches: feature/han-nom-research-library-v0.1
- push.paths:
  - public-site/research/**
  - public-site/shared/research-shell.*
  - public-site/sw.js
  - scripts/build-public-site.mjs
  - scripts/test-public-research-navigation.mjs
  - scripts/test-report-sessions.mjs
  - preview-site/**
  - minh-triet-phuong-dong/**
  - src/**
  - data/**
  - scripts/test-mobile-preview.mjs
  - .github/workflows/mobile-browser-qa.yml
- pull_request.paths:
  - public-site/research/**
  - public-site/shared/research-shell.*
  - public-site/sw.js
  - scripts/build-public-site.mjs
  - scripts/test-public-research-navigation.mjs
  - preview-site/**
  - minh-triet-phuong-dong/**
  - src/**
  - data/**
  - scripts/test-mobile-preview.mjs
  - .github/workflows/mobile-browser-qa.yml
- Lưu ý: scripts/test-report-sessions.mjs có trong push.paths nhưng không có trong pull_request.paths.
- workflow_dispatch: có.

### public-site-build.yml

- pull_request.paths:
  - public-site/**
  - public-site/release.json
  - preview-site/**
  - minh-triet-phuong-dong/**
  - data/catalog/**
  - data/questionnaires/**
  - src/calendar/**
  - src/human-understanding/**
  - scripts/build-public-site.mjs
  - scripts/validate-preview.mjs
  - scripts/validate-content.mjs
  - scripts/validate-public-site.mjs
  - scripts/validate-so-workshop.mjs
  - scripts/test-main-app-navigation.mjs
  - scripts/windows/**
  - GEMINI.md
  - .gemini/**
  - .geminiignore
  - docs/agent-work-queue.md
  - docs/antigravity-remote-agent-setup.md
  - docs/marketing/**
  - docs/research/**
  - .github/workflows/public-site-build.yml
- push.branches: release/public-review-2026-12-11-v2
- push.paths:
  - public-site/**
  - public-site/release.json
  - preview-site/**
  - minh-triet-phuong-dong/**
  - data/catalog/**
  - data/questionnaires/**
  - src/calendar/**
  - src/human-understanding/**
  - scripts/build-public-site.mjs
  - scripts/validate-preview.mjs
  - scripts/validate-content.mjs
  - scripts/validate-public-site.mjs
  - scripts/validate-so-workshop.mjs
  - .github/workflows/public-site-build.yml
- Lưu ý: các path scripts/test-main-app-navigation.mjs, scripts/windows/**, GEMINI.md, .gemini/**, .geminiignore, docs/agent-work-queue.md, docs/antigravity-remote-agent-setup.md và docs/marketing/**, docs/research/** có trong pull_request.paths nhưng không có trong push.paths.
- workflow_dispatch: có.

### validate-preview.yml

- push.branches: feature/han-nom-research-library-v0.1
- push.paths:
  - preview-site/**
  - scripts/validate-preview.mjs
  - tests/**
  - .github/workflows/validate-preview.yml
- pull_request.paths:
  - preview-site/**
  - scripts/validate-preview.mjs
  - tests/**
  - .github/workflows/validate-preview.yml
- workflow_dispatch: không có.

## 6. Kết quả phân tích YAML độc lập

Đã chạy bộ phân tích cú pháp YAML cục bộ trên đúng nội dung của cả 5 tệp (không gọi GitHub Actions, không dùng runner). Cả 5 tệp đều parse thành công; mỗi job có runs-on: ubuntu-latest và steps là danh sách. Không có steps: null.
