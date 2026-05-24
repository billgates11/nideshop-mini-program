const util = require('../../utils/util.js');
const api = require('../../config/api.js');

const app = getApp()
Page({
  data: {
    goodsCount: 0,
    newGoods: [],
    hotGoods: [],
    banner: [],
    categories: [
      { name: '蛋糕', icon: '🎂', id: 1 },
      { name: '面包', icon: '🍞', id: 2 },
      { name: '甜品', icon: '🍰', id: 3 },
      { name: '咖啡', icon: '☕', id: 4 },
      { name: '奶茶', icon: '🧋', id: 5 },
    ]
  },
  onShareAppMessage: function () {
    return {
      title: '甜也甜品预定',
      desc: '新鲜烘焙，每日预定',
      path: '/pages/index/index'
    }
  },
  getIndexData: function () {
    let that = this;
    util.request(api.IndexUrl).then(function (res) {
      if (res.errno === 0) {
        that.setData({
          newGoods: res.data.newGoodsList || [],
          hotGoods: res.data.hotGoodsList || [],
          banner: res.data.banner || []
        });
      }
    });
  },
  onLoad: function (options) {
    this.getIndexData();
  },
})
