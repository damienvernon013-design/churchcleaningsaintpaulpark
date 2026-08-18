const CRM_ENDPOINT = 'https://thequotemasters.com/crm_api/api.php?action=push_lead';

// Church/faith-facility industry code from CRM-QM API docs sample payload.
// Confirm this is the correct code for this vertical before relying on it in production.
const INDUSTRY_CODE = 23;

const FACILITY_TYPE_ANSWERS = {
  'Church / Sanctuary': '101',
  'Chapel': '102',
  'Fellowship hall': '103',
  'School or daycare': '104',
  'Other faith facility': '105',
};

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function splitName(fullName) {
  const trimmed = fullName.trim().replace(/\s+/g, ' ');
  const parts = trimmed.split(' ');
  if (parts.length === 1) return { first_name: parts[0], last_name: '' };
  return { first_name: parts.slice(0, -1).join(' '), last_name: parts[parts.length - 1] };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const token = process.env.CRM_API_TOKEN;
  if (!token) {
    console.error('CRM_API_TOKEN is not configured');
    return res.status(500).json({ ok: false, error: 'Server is not configured to accept quote requests right now.' });
  }

  const body = req.body || {};
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const zip = String(body.zip || '').trim();
  const facilityType = String(body.facility_type || '').trim();
  const message = String(body.message || '').trim();
  const utmSource = String(body.utm_source || '').slice(0, 255);

  if (!name || !phone || !email || !zip) {
    return res.status(400).json({ ok: false, error: 'Name, phone, email, and ZIP code are required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (!/^\d{5}$/.test(zip)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid 5-digit ZIP code.' });
  }

  const { first_name, last_name } = splitName(name);
  const questions = [];
  const answerId = FACILITY_TYPE_ANSWERS[facilityType];
  if (answerId) {
    questions.push({ question_id: '1', answer_id: answerId });
  }

  const payload = {
    zip,
    customer: {
      company_name: '',
      first_name,
      last_name,
      position: '',
      phone: phone.replace(/[^\d]/g, ''),
      email,
      email2: '',
      address: '',
      service_address: '',
      notes: message,
    },
    industry: INDUSTRY_CODE,
    questions,
    appointments: [],
    number_of_quotes: '1',
    utm_source: utmSource,
  };

  try {
    const crmResponse = await fetch(CRM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const responseText = await crmResponse.text();

    if (!crmResponse.ok) {
      console.error('CRM push_lead failed', crmResponse.status, responseText);
      return res.status(502).json({ ok: false, error: 'We could not submit your request right now. Please call us instead.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('CRM push_lead error', err);
    return res.status(502).json({ ok: false, error: 'We could not submit your request right now. Please call us instead.' });
  }
};
