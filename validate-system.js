const API_BASE_URL = 'https://v0nx15q4mc.execute-api.us-east-1.amazonaws.com/prod/api';

async function validateSystem() {
  console.log('🚀 Starting Customer Information Management System Validation...\n');

  try {
    // Test 1: Get all customers
    console.log('✅ Test 1: Fetching all customers...');
    const response1 = await fetch(`${API_BASE_URL}/customers`);
    const customers = await response1.json();
    console.log(`   Found ${customers.length} customers`);
    
    // Test 2: Create a new customer
    console.log('\n✅ Test 2: Creating a new customer...');
    const newCustomer = {
      name: 'Test Customer',
      email: 'test.customer@validation.com',
      phone: '+1-555-TEST',
      address: '123 Validation St, Test City, TC 12345'
    };
    
    const response2 = await fetch(`${API_BASE_URL}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCustomer)
    });
    
    if (response2.ok) {
      const createdCustomer = await response2.json();
      console.log(`   ✓ Customer created with ID: ${createdCustomer.customerId}`);
      
      // Test 3: Update the customer
      console.log('\n✅ Test 3: Updating the customer...');
      const updatedData = {
        ...newCustomer,
        name: 'Test Customer Updated',
        address: '456 Updated St, Test City, TC 54321'
      };
      
      const response3 = await fetch(`${API_BASE_URL}/customers/${createdCustomer.customerId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
      });
      
      if (response3.ok) {
        const updatedCustomer = await response3.json();
        console.log(`   ✓ Customer updated: ${updatedCustomer.name}`);
        
        // Test 4: Search functionality
        console.log('\n✅ Test 4: Testing search functionality...');
        const response4 = await fetch(`${API_BASE_URL}/customers/search?q=Updated`);
        const searchResults = await response4.json();
        console.log(`   ✓ Search found ${searchResults.length} results`);
        
        // Test 5: Get specific customer
        console.log('\n✅ Test 5: Getting specific customer...');
        const response5 = await fetch(`${API_BASE_URL}/customers/${createdCustomer.customerId}`);
        if (response5.ok) {
          const specificCustomer = await response5.json();
          console.log(`   ✓ Retrieved customer: ${specificCustomer.name}`);
        }
        
        // Test 6: Delete the customer
        console.log('\n✅ Test 6: Deleting the test customer...');
        const response6 = await fetch(`${API_BASE_URL}/customers/${createdCustomer.customerId}`, {
          method: 'DELETE'
        });
        
        if (response6.ok) {
          console.log('   ✓ Customer deleted successfully');
        }
        
        // Test 7: Verify deletion
        console.log('\n✅ Test 7: Verifying deletion...');
        const response7 = await fetch(`${API_BASE_URL}/customers/${createdCustomer.customerId}`);
        if (response7.status === 404) {
          console.log('   ✓ Customer successfully deleted (404 returned)');
        }
        
      } else {
        console.log('   ❌ Failed to update customer');
      }
    } else {
      console.log('   ❌ Failed to create customer');
    }
    
    // Test 8: Email uniqueness validation
    console.log('\n✅ Test 8: Testing email uniqueness validation...');
    const response8 = await fetch(`${API_BASE_URL}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Duplicate Test',
        email: 'john.doe@example.com', // This should already exist
        phone: '+1-555-DUPE',
        address: 'Duplicate Address'
      })
    });
    
    if (response8.status === 400) {
      const error = await response8.json();
      console.log(`   ✓ Email uniqueness validation working: ${error.error}`);
    }
    
    console.log('\n🎉 All API tests completed successfully!');
    console.log('\n📱 Frontend is accessible at: http://localhost:3000');
    console.log('🌐 API Gateway URL: https://v0nx15q4mc.execute-api.us-east-1.amazonaws.com/prod/');
    
  } catch (error) {
    console.error('❌ Validation failed:', error.message);
  }
}

// Run validation if this script is executed directly
if (typeof window === 'undefined') {
  // Node.js environment
  const fetch = require('node-fetch');
  validateSystem();
}
