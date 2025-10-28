# AppChat Automation Testing với n8n

## Tổng quan

Hệ thống automation testing này sử dụng n8n để tự động chạy tests cho AppChat app, bao gồm:

- Unit tests cho React Native components
- API tests cho Firebase services
- Automated notifications qua Slack
- Scheduled testing (mỗi 6 giờ)

## Cài đặt và Chạy

### 1. Cài đặt Dependencies

```bash
yarn install
```

### 2. Khởi động n8n

```bash
cd automation
./setup.sh
```

Script này sẽ:

- Cài đặt test dependencies
- Khởi động n8n với Docker
- Cung cấp thông tin đăng nhập

### 3. Truy cập n8n Dashboard

Mở trình duyệt và truy cập: http://localhost:5678

**Thông tin đăng nhập:**

- Username: `admin`
- Password: `your_secure_password`

### 4. Import Workflow

1. Trong n8n dashboard, click "Import from file"
2. Chọn file: `automation/n8n/appchat-testing-workflow.json`
3. Workflow sẽ được import với các nodes:
   - Schedule Trigger (chạy mỗi 6 giờ)
   - Run API Tests
   - Check Test Results
   - Success/Failure Notifications
   - Run Unit Tests

## Các Loại Tests

### Unit Tests

Tests cho React Native components:

```bash
yarn test           # Chạy tất cả unit tests
yarn test:watch     # Chạy tests trong watch mode
yarn test:coverage  # Chạy tests với coverage report
```

**Ví dụ test file:** `tests/unit/themed-text.test.tsx`

### API Tests

Tests cho Firebase API endpoints:

```bash
yarn test:api       # Chạy API tests
```

**Ví dụ test file:** `tests/api/firebase-api.test.js`

## Workflow Configuration

### Schedule Trigger

- **Cron Expression**: `0 */6 * * *` (mỗi 6 giờ)
- **Timezone**: Asia/Ho_Chi_Minh

### Test Execution Flow

1. **Schedule Trigger** → kích hoạt workflow theo lịch
2. **Run API Tests** → chạy API tests
3. **Check Test Results** → kiểm tra kết quả (pass/fail)
4. **Success Notification** → gửi thông báo thành công (nếu pass)
5. **Failure Notification** → gửi thông báo lỗi (nếu fail)
6. **Run Unit Tests** → chạy unit tests (nếu API tests pass)

## Slack Integration

### Setup Slack Notifications

1. Tạo Slack App tại: https://api.slack.com/apps
2. Tạo Incoming Webhook
3. Trong n8n, cấu hình Slack nodes:
   - **Webhook URL**: URL từ Slack app
   - **Channel**: `#dev-alerts` (hoặc channel bạn muốn)
   - **Username**: `n8n-bot`

### Message Templates

**Success Message:**

```
✅ AppChat API tests passed successfully!
📊 All endpoints responding correctly
🕒 Tested at: {{$now}}
```

**Failure Message:**

```
❌ AppChat API tests failed!
🚨 Please check the logs immediately
🔗 Dashboard: http://localhost:5678
```

## Environment Variables

Tạo file `.env` trong thư mục gốc:

```bash
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_API_KEY=your-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com

# Testing Configuration
API_BASE_URL=http://localhost:3000
TEST_TIMEOUT=5000

# Slack Configuration (Optional)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK
SLACK_CHANNEL=#dev-alerts
```

## Customization

### Thay đổi Schedule

Trong workflow, sửa cron expression:

- Mỗi giờ: `0 * * * *`
- Mỗi ngày 9AM: `0 9 * * *`
- Thứ 2-6 lúc 9AM: `0 9 * * 1-5`

### Thêm Tests Mới

1. **Unit Tests**: Tạo file trong `tests/unit/`
2. **API Tests**: Thêm vào `tests/api/run-api-tests.js`
3. **Integration Tests**: Tạo thư mục `tests/integration/`

### Custom Notifications

Có thể thêm notifications cho:

- Email (SMTP)
- Microsoft Teams
- Discord
- Custom webhooks

## Troubleshooting

### n8n không khởi động

```bash
# Kiểm tra Docker logs
docker-compose logs n8n

# Restart containers
docker-compose down
docker-compose up -d
```

### Tests fail

```bash
# Chạy tests manual để debug
yarn test:api
yarn test

# Kiểm tra Firebase connection
firebase projects:list
```

### Memory issues

Trong `docker-compose.yml`, thêm:

```yaml
services:
  n8n:
    deploy:
      resources:
        limits:
          memory: 512M
        reservations:
          memory: 256M
```

## Best Practices

1. **Test Organization**: Tách biệt unit tests và integration tests
2. **Mock Data**: Sử dụng mock data cho tests, không test với production data
3. **Environment Separation**: Sử dụng Firebase project riêng cho testing
4. **Monitoring**: Set up alerts cho failed tests
5. **Documentation**: Cập nhật docs khi thêm tests mới

## Advanced Features

### Database Testing

Thêm PostgreSQL database cho n8n:

```bash
# Database connection trong workflow
DB_HOST=postgres
DB_USER=n8n
DB_PASSWORD=n8n_password
DB_NAME=n8n
```

### Custom Scripts

Tạo custom scripts trong `automation/scripts/`:

```bash
automation/scripts/
├── backup-data.sh
├── deploy-test.sh
└── notification-webhook.js
```

### Multi-Environment Testing

Test trên nhiều environments:

- Development
- Staging
- Production (read-only tests)

## Links Hữu Ích

- [n8n Documentation](https://docs.n8n.io/)
- [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- [Firebase Testing](https://firebase.google.com/docs/emulator-suite)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
