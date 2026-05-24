var util = require('../../utils/util.js');
var api = require('../../config/api.js');

Page({
  data: {
    navList: [],
    categoryList: [],
    currentCategory: {},
    scrollTop: 0,
    goodsCount: 0
  },
  onLoad: function () {
    this.getCatalog();
  },
  getCatalog: function () {
    let that = this;
    util.request(api.GoodsCategory).then(function (res) {
      if (res.errno === 0 && res.data.categoryList) {
        that.setData({
          navList: res.data.categoryList,
          currentCategory: res.data.currentCategory || res.data.categoryList[0]
        });
      } else {
        // 默认分类
        let defaults = [
          { id: 1, name: '蛋糕', front_name: '新鲜蛋糕' },
          { id: 2, name: '面包', front_name: '手工面包' },
          { id: 3, name: '甜品', front_name: '精致甜品' },
          { id: 4, name: '咖啡', front_name: '现磨咖啡' },
          { id: 5, name: '奶茶', front_name: '手作奶茶' }
        ];
        that.setData({
          navList: defaults,
          currentCategory: defaults[0]
        });
      }
    });
  },
  switchCate: function (e) {
    let id = e.currentTarget.dataset.id;
    let current = this.data.navList.find(item => item.id == id);
    if (current) {
      this.setData({ currentCategory: current });
    }
  },
  goCategory: function (e) {
    let id = e.currentTarget.dataset.id;
    let name = e.currentTarget.dataset.name;
    wx.navigateTo({
      url: '/pages/category/category?id=' + id + '&name=' + name
    });
  }
})
