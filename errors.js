function handleErrors(error, req, res, next) {
  console.error(error.message);

  if (error.name === 'ValidationError' || error.name === 'CastError' ||
      error.name === 'SyntaxError') {
    return res.status(400).json({ success: false, message: error.message });
  }

  res.status(500).json({ success: false, message: 'Unexpected server error' });
}

module.exports = handleErrors;
