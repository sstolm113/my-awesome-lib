const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    library: 'MyAwesomeLib',
    libraryTarget: 'umd'
  },
  module: {
    rules: [
      {
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            // Эти две строки решают проблему:
            presets: ['@babel/preset-env'],
            sourceType: 'module' 
          }
        }
      }
    ]
  },
  mode: 'production'
};
