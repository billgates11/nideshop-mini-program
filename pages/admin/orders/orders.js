var app = getApp();
var api = require('../../../config/api.js');

Page({
  data: {
    orders: [],
    filterStatus: -1,
    statusLabels: ['待确认', '已确认', '已完成', '已取消']
  },

  onShow() { this.loadOrders() },

  loadOrders() {
    let url = app.globalData.apiRoot + 'admin/orders';
    if (this.data.filterStatus >= 0) url += '?status=' + this.data.filterStatus;
    wx.request({
      url: url,
      header: { 'X-Admin-Token': wx.getStorageSync('admin_token') },
      success: (res) => {
        if (res.data.errno === 0) {
          this.setData({ orders: res.data.data.data || [] });
        } else {
          wx.showToast({ title: '加载失败', icon: 'none' });
        }
      }
    });
  },

  onStatusFilter(e) {
    const status = parseInt(e.currentTarget.dataset.status);
    this.setData({ filterStatus: status }, () => this.loadOrders());
  },

  onConfirm(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '确认订单',
      content: '确定确认此订单？',
      success: (r) => {
        if (r.confirm) this.updateStatus(id, 1);
      }
    });
  },

  onComplete(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '完成订单',
      content: '确定标记为已完成？',
      success: (r) => {
        if (r.confirm) this.updateStatus(id, 2);
      }
    });
  },

  onCancel(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '取消订单',
      content: '确定取消此订单？',
      success: (r) => {
        if (r.confirm) this.updateStatus(id, 3);
      }
    });
  },

  updateStatus(id, status) {
    wx.request({
      url: app.globalData.apiRoot + 'admin/order/status',
      method: 'POST',
      header: { 'X-Admin-Token': wx.getStorageSync('admin_token') },
      data: { id: id, status: status },
      success: (res) => {
        if (res.data.errno === 0) {
          wx.showToast({ title: '更新成功', icon: 'success' });
          this.loadOrders();
        } else {
          wx.showToast({ title: res.data.errmsg || '操作失败', icon: 'none' });
        }
      }
    });
  },

  goProducts() {
    wx.navigateTo({ url: '/pages/admin/products/products' });
  }
})
