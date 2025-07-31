import {FormEvent, useContext, useState} from 'react';
import {useStripe, useElements, PaymentElement, Elements} from '@stripe/react-stripe-js';
import {LoaderContext} from '../../service/LoaderProvider';
import {loadStripe} from '@stripe/stripe-js';
import {Button} from '@mui/material';

const API_BASE_URL = import.meta.env.VITE_API;
const STRIPE_PUBLISHABLE_KEY = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [message, setMessage] = useState('');
  const {switchLoader} = useContext(LoaderContext);

  const handleCheckout = async (event: FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    switchLoader(true);

    const {error, paymentIntent} = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${API_BASE_URL}/book/success`, // or handle manually
      },
      redirect: 'if_required',
    });

    if (paymentIntent && paymentIntent.status === 'succeeded') {
      setMessage('Payment successful!');
    }

    if (paymentIntent && paymentIntent.status !== 'succeeded') {
      setMessage('Payment status: ' + paymentIntent?.status);
    }

    if (error) {
      setMessage(error.message ?? 'An error occurred.');
    }

    switchLoader(false);
  };

  return (
    <form onSubmit={handleCheckout} style={{maxWidth: 500, margin: 'auto', padding: 20}}>
      <PaymentElement />

      <Button
        variant="contained"
        type="submit"
        disabled={!stripe || !elements}
        sx={{mt: 2, mb: 2}}
        fullWidth>
        Pay
      </Button>

      {message !== null && <div style={{marginTop: 20, color: 'red'}}>{message}</div>}
    </form>
  );
};

type StripeCheckoutProps = {
  clientSecret: string;
};

const StripeCheckout = ({clientSecret}: StripeCheckoutProps) => {
  return (
    <>
      {clientSecret !== null ? (
        <Elements
          stripe={stripePromise}
          options={{
            clientSecret: clientSecret,
            appearance: {
              theme: 'night',
              variables: {
                colorPrimary: '#e4b4d8',
                spacingUnit: '4px',
                borderRadius: '5px',
                colorBackground: '#151515',
                colorText: '#c2afe9',
                colorTextSecondary: '#754ccd',
                iconColor: '#c2afe9',
              },
            },
          }}>
          <CheckoutForm />
        </Elements>
      ) : null}
    </>
  );
};

export default StripeCheckout;
