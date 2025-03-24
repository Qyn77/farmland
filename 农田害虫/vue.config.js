// vue.config.js
module.exports = {
    chainWebpack: config => {
        // 确保图片资源被正确处理
        config.module
          .rule('images')
          .test(/\.(png|jpe?g|gif|svg)(\?.*)?$/)
          .use('url-loader')
          .loader('url-loader')
          .options({
                limit: 10000,
                name: 'img/[name].[hash:7].[ext]'
            });
    }
};