function onChange(control, oldValue, newValue, isLoading) {
  var MAPA = {
    compra: { fornecedor: 'o', preco_compra: 'O', impostos: 'O' },
    venda:  { cliente: 'o', mercado: 'O', preco_venda: 'O' }
  };
  var TODOS = ['fornecedor', 'preco_compra', 'impostos', 'cliente', 'mercado', 'preco_venda'];
  var regra = MAPA[newValue] || {};
  TODOS.forEach(function (campo) {
    g_form.setMandatory(campo, false);
    g_form.setDisplay(campo, !!regra[campo]);
    g_form.setMandatory(campo, regra[campo] === 'O');
  });
}
