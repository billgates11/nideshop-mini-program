// 甜也甜品预定 - API配置
const ApiRootUrl = 'http://127.0.0.1:8361/api/';

module.exports = {
  IndexUrl: ApiRootUrl + 'index/index',
  GoodsList: ApiRootUrl + 'goods/list',
  GoodsCategory: ApiRootUrl + 'goods/category',
  GoodsDetail: ApiRootUrl + 'goods/detail',
  GoodsNew: ApiRootUrl + 'goods/new',
  
  AuthLoginByWeixin: ApiRootUrl + 'auth/loginByWeixin',
  
  CartList: ApiRootUrl + 'cart/index',
  CartAdd: ApiRootUrl + 'cart/add',
  CartUpdate: ApiRootUrl + 'cart/update',
  CartDelete: ApiRootUrl + 'cart/delete',
  CartChecked: ApiRootUrl + 'cart/checked',
  CartGoodsCount: ApiRootUrl + 'cart/goodscount',
  CartCheckout: ApiRootUrl + 'cart/checkout',
  
  OrderSubmit: ApiRootUrl + 'order/submit',
  OrderList: ApiRootUrl + 'order/list',
  OrderDetail: ApiRootUrl + 'order/detail',
  OrderCancel: ApiRootUrl + 'order/cancel',
  
  AddressList: ApiRootUrl + 'address/list',
  AddressDetail: ApiRootUrl + 'address/detail',
  AddressSave: ApiRootUrl + 'address/save',
  
  SearchIndex: ApiRootUrl + 'search/index',
  SearchResult: ApiRootUrl + 'search/result',
};
