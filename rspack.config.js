module.exports = {
  module: {
    rules: [
      // Import the bundled kernel Python sources as raw strings
      {
        test: /\.py$/,
        type: 'asset/source'
      }
    ]
  }
};
