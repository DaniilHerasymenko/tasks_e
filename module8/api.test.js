const axios = require('axios');
const assert = require('assert'); 

const api = axios.create({
  baseURL: 'https://restful-booker.herokuapp.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

const newBooking = {
  firstname: "Ben",
  lastname: "Howard",
  totalprice: 111,
  depositpaid: true,
  bookingdates: {
    checkin: "2018-01-01",
    checkout: "2019-01-01"
  },
  additionalneeds: "Breakfast"
};

const changedBooking = {
  firstname: "Ben",
  lastname: "Howard",
  totalprice: 365,
  depositpaid: true,
  bookingdates: {
    checkin: "2018-12-01",
    checkout: "2018-12-11"
  },
  additionalneeds: "All-Inclusive"
};

api.interceptors.request.use(config => {
  const cookie = api.defaults.headers.common['Cookie'];
  if (cookie) {
    config.headers.Cookie = cookie;
  }
  return config;
});

function getAuthToken() {
  const credentials = { username: 'admin', password: 'password123' };
  return api.post('/auth', credentials)
    .then(response => {
      assert.strictEqual(response.status, 200);

      const token = response.data.token;
      assert.ok(token && token !== 'null' && token !== 'undefined', 'Token must be valid string');
      
      api.defaults.headers.common['Cookie'] = `token=${token}`;
      delete api.defaults.headers.common['Authorization'];
      return token;
    })
    .catch(error => {
      console.error('Auth failed:', error.response?.status, error.response?.data);
      throw error;
    });
}

function createBooking(newBooking) {
  return api.post('/booking', newBooking)
    .then(response => {
      const bookingId = response.data.bookingid;

      assert.strictEqual(response.status, 200);
      assert.ok(response.headers['content-type'].includes('application/json'));
      assert.ok(bookingId > 0);

      assert.strictEqual(
        response.data.booking.firstname,
        newBooking.firstname
      );

      console.log('CREATE - ID:', bookingId);
      return bookingId;
    });
}

function updateBooking(bookingId, changedBooking) {
  return api.put(`/booking/${bookingId}`, changedBooking)
    .then(response => {
      assert.strictEqual(response.status, 200);
      assert.strictEqual(response.data.totalprice, changedBooking.totalprice);
      console.log('UPDATE - Status:', response.status);
      return response.data;
    })
    .catch(error => {
        console.error(`Update failed: ${error.response?.status}`);
        throw error;
    });

}

function getBooking(bookingId) {
  return api.get(`/booking/${bookingId}`)
    .then(function (response) {
      assert.strictEqual(response.status, 200, 'GET status should be 200');
      console.log('GET - Status:', response.status);
      return response.data;
    })
    .catch(error => {
      console.error('Get failed:', error.message);
      throw error;
    });
}

function deleteBooking(bookingId) {
  return api.delete(`/booking/${bookingId}`)
    .then(response => {
      assert.ok([200, 201].includes(response.status));
      console.log('DELETE - Status:', response.status);
    })
    .catch(error => {
      console.error(`Delete failed: ${error.response?.status}`);
      throw error;
    });
}

async function bookingWorkflow(newBooking) {
  try {
    await getAuthToken();

    const bookingId = await createBooking(newBooking);
    await updateBooking(bookingId, changedBooking);
    await getBooking(bookingId);
    await deleteBooking(bookingId);
    
    try {
      await api.get(`/booking/${bookingId}`);
    } catch (err) {
      assert.strictEqual(err.response.status, 404);
      console.log('Booking deleted');
    }

    console.log('DELETE, GET, PUT and POST requests are implemented');
  } catch (err) {
    console.error('Workflow failed:', err.message);
  }
}

bookingWorkflow(newBooking);