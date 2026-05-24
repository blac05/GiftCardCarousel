const stripe = require("../services/stripe.service");

exports.createPaymentIntent = async (req, res) => {

  try {

    const { amount } = req.body;

    const paymentIntent =
      await stripe.paymentIntents.create({
        amount,
        currency: "usd",
        automatic_payment_methods: {
          enabled: true
        }
      });

    res.send({
      clientSecret: paymentIntent.client_secret
    });

  } catch (err) {

    res.status(500).send(err.message);

  }
};