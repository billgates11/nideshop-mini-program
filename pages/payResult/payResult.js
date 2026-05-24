var util = require('../../utils/util.js');
var api = require('../../config/api.js');

var app = getApp();
Page({
  data: {
    status: false,
    orderId: 0
  },

  onLoad: function (options) {
    this.setData({
      orderId: options.orderId || 0,
      status: options.status
    });
  },

  goOrder: function () {
    wx.switchTab({ url: '/pages/ucenter/order/order' });
  },

  goHome: function () {
    wx.switchTab({ url: '/pages/index/index' });
  }
});
