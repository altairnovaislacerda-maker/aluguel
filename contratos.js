const { getStore } = require('@netlify/blobs');

exports.handler = async (event) => {
  // Armazenamento persistente entre deploys
  const store = getStore({ name: 'alugueis', consistency: 'strong' });

  // GET → devolve a lista de contratos salva no servidor
  if (event.httpMethod === 'GET') {
    try {
      const dados = await store.get('contratos', { type: 'json' });
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados || [])
      };
    } catch (err) {
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([])
      };
    }
  }

  // POST → grava a lista de contratos no servidor
  if (event.httpMethod === 'POST') {
    try {
      const contratos = JSON.parse(event.body);
      await store.setJSON('contratos', contratos);
      return {
        statusCode: 200,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ok: true })
      };
    } catch (err) {
      return {
        statusCode: 500,
        body: JSON.stringify({ ok: false, erro: err.message })
      };
    }
  }

  return { statusCode: 405, body: 'Método não permitido' };
};