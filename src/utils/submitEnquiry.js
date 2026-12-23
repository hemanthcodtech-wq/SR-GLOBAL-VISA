import axios from 'axios';

const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = 'bb3b6269-286d-4b46-b854-2df97019a7d6';

export async function submitEnquiry(payload, subject = 'New Visa Enquiry — SR Global Visas') {
  const response = await axios.post(
    WEB3FORMS_URL,
    {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject,
      from_name: 'SR Global Visas Website',
      ...payload,
    },
    {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    }
  );

  if (!response.data?.success) {
    throw new Error(response.data?.message || 'Submission failed');
  }

  return response.data;
}
