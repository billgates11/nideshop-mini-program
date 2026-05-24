var app = getApp();

Page({
  data: { products: [], keyword: '' },

  onShow() { this.loadProducts() },

  loadProducts() {
    let url = app.globalData.apiRoot + 'admin/products?size=50';
    if (this.data.keyword) url += '&keyword=' + this.data.keyword;
    wx.request({
      url: url,
      header: { 'X-Admin-Token': wx.getStorageSync('admin_token') },
      success: (res) => {
        if (res.data.errno === 0) {
          this.setData({ products: res.data.data.data || [] });
        }
      }
    });
  },

  onSearchInput(e) {
    this.setData({ keyword: e.detail.value });
  },

  onSearch() {
    this.loadProducts();
  },

  onToggleSale(e) {
    const item = e.currentTarget.dataset.item;
    wx.request({
      url: app.globalData.apiRoot + 'admin/product/update',
      method: 'POST',
      header: { 'X-Admin-Token': wx.getStorageSync('admin_token') },
      data: {
        id: item.id, name: item.name, goods_brief: item.goods_brief || '',
        category_id: item.category_id || 0, list_pic_url: item.list_pic_url || '',
        price: item.price || 0, goods_desc: item.goods_desc || '',
        is_new: item.is_new, is_hot: item.is_hot, is_on_sale: item.is_on_sale ? 0 : 1
      },
      success: (res) => {
        if (res.data.errno === 0) {
          wx.showToast({ title: item.is_on_sale ? '已下架' : '已上架', icon: 'success' });
          this.loadProducts();
        } else {
          wx.showToast({ title: '操作失败', icon: 'none' });
        }
      }
    });
  }
})
