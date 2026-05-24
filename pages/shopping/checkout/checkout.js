var util = require('../../../utils/util.js');
var api = require('../../../config/api.js');

var app = getApp();

Page({
  data: {
    checkedGoodsList: [],
    goodsTotalPrice: 0.00,
    actualPrice: 0.00,
    // 预定人信息
    customerName: '',
    phone: '',
    address: '',
    remark: ''
  },

  onShow: function () {
    wx.showLoading({ title: '加载中...' });
    this.getCheckoutInfo();
  },

  getCheckoutInfo: function () {
    let that = this;
    util.request(api.CartCheckout, {}).then(function (res) {
      if (res.errno === 0) {
        that.setData({
          checkedGoodsList: res.data.checkedGoodsList || [],
          actualPrice: res.data.actualPrice || 0,
          goodsTotalPrice: res.data.goodsTotalPrice || 0
        });
      }
      wx.hideLoading();
    });
  },

  // 输入预定人姓名
  onNameInput: function (e) {
    this.setData({ customerName: e.detail.value });
  },

  // 输入联系电话
  onPhoneInput: function (e) {
    this.setData({ phone: e.detail.value });
  },

  // 输入地址（选填）
  onAddressInput: function (e) {
    this.setData({ address: e.detail.value });
  },

  // 输入备注
  onRemarkInput: function (e) {
    this.setData({ remark: e.detail.value });
  },

  // 提交预定
  submitOrder: function () {
    if (!this.data.customerName.trim()) {
      util.showErrorToast('请输入您的姓名');
      return;
    }
    if (!/^1\d{10}$/.test(this.data.phone)) {
      util.showErrorToast('请输入正确的手机号');
      return;
    }

    util.request(api.OrderSubmit, {
      customerName: this.data.customerName,
      phone: this.data.phone,
      address: this.data.address,
      remark: this.data.remark
    }, 'POST').then(res => {
      if (res.errno === 0) {
        wx.redirectTo({
          url: '/pages/payResult/payResult?status=1&orderId=' + res.data.orderId
        });
      } else {
        util.showErrorToast(res.errmsg || '预定失败，请重试');
      }
    }).catch(() => {
      util.showErrorToast('网络错误，请重试');
    });
  }
})
