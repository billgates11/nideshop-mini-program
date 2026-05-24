var app = getApp();
Page({
  data: { password: '' },
  onInput(e) { this.setData({ password: e.detail.value }) },
  onLogin() {
    if (!this.data.password) { wx.showToast({ title: '请输入密码', icon: 'none' }); return }
    wx.request({
      url: app.globalData.apiRoot + 'admin/login',
      method: 'POST',
      data: { password: this.data.password },
      success: (res) => {
        if (res.data.errno === 0) {
          wx.setStorageSync('admin_token', res.data.data.token)
          wx.redirectTo({ url: '/pages/admin/orders/orders' })
        } else {
          wx.showToast({ title: res.data.errmsg || '密码错误', icon: 'none' })
        }
      }
    })
  }
})
