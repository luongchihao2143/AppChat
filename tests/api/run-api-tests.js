const axios = require("axios");

// Test configuration
const config = {
  baseUrl: process.env.API_BASE_URL || "http://localhost:3000",
  timeout: 5000,
};

// Simple test runner for API endpoints
class ApiTestRunner {
  constructor() {
    this.tests = [];
    this.results = [];
  }

  addTest(name, testFn) {
    this.tests.push({ name, testFn });
  }

  async runTests() {
    console.log("🚀 Starting API tests...\n");

    for (const test of this.tests) {
      try {
        console.log(`⏳ Running: ${test.name}`);
        await test.testFn();
        console.log(`✅ PASSED: ${test.name}`);
        this.results.push({ name: test.name, status: "PASSED" });
      } catch (error) {
        console.log(`❌ FAILED: ${test.name}`);
        console.log(`   Error: ${error.message}`);
        this.results.push({
          name: test.name,
          status: "FAILED",
          error: error.message,
        });
      }
      console.log("");
    }

    this.printResults();
    return this.results;
  }

  printResults() {
    console.log("📊 Test Results Summary:");
    console.log("========================");

    const passed = this.results.filter((r) => r.status === "PASSED").length;
    const failed = this.results.filter((r) => r.status === "FAILED").length;

    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📈 Total:  ${this.results.length}`);

    if (failed > 0) {
      console.log("\n❌ Failed Tests:");
      this.results
        .filter((r) => r.status === "FAILED")
        .forEach((test) => {
          console.log(`   - ${test.name}: ${test.error}`);
        });
    }
  }
}

// Example API tests
const runner = new ApiTestRunner();

// Test 1: Health check
runner.addTest("Health Check", async () => {
  // For demo purposes, we'll simulate API calls
  console.log("   📡 Checking API health...");
  await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate API call
  // In real scenario: const response = await axios.get('/health');
  // assert(response.status === 200);
});

// Test 2: User creation
runner.addTest("Create User", async () => {
  console.log("   👤 Testing user creation...");
  await new Promise((resolve) => setTimeout(resolve, 300));
  // In real scenario:
  // const userData = { name: 'Test User', email: 'test@example.com' };
  // const response = await axios.post('/users', userData);
  // assert(response.status === 201);
});

// Test 3: Message sending
runner.addTest("Send Message", async () => {
  console.log("   💬 Testing message sending...");
  await new Promise((resolve) => setTimeout(resolve, 400));
  // In real scenario:
  // const messageData = { text: 'Hello!', userId: 'user123' };
  // const response = await axios.post('/messages', messageData);
  // assert(response.status === 200);
});

// Run tests if called directly
if (require.main === module) {
  runner.runTests().then((results) => {
    const failedCount = results.filter((r) => r.status === "FAILED").length;
    process.exit(failedCount > 0 ? 1 : 0);
  });
}

module.exports = ApiTestRunner;
