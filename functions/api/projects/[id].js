export async function onRequestGet(context) {
  const { env, params } = context;
  const { id } = params;
  try {
    const project = await env.DB.prepare(
      'SELECT id, name, data, created_at, updated_at FROM projects WHERE id = ?'
    ).bind(id).first();

    if (!project) {
      return new Response(JSON.stringify({ error: '项目不存在或已被删除' }), {
        status: 404, headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ project }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: '获取项目失败' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function onRequestPut(context) {
  const { request, env, params } = context;
  const { id } = params;
  try {
    const body = await request.json();
    let { name, data } = body;

    name = (name || '').trim();
    if (!name) name = '未命名项目';
    if (name.length > 100) {
      return new Response(JSON.stringify({ error: '项目名称不能超过100个字' }), {
        status: 400, headers: { 'Content-Type': 'application/json' }
      });
    }

    if (typeof data !== 'string') {
      return new Response(JSON.stringify({ error: '数据格式错误' }), {
        status: 400, headers: { 'Content-Type': 'application/json' }
      });
    }

    if (new TextEncoder().encode(data).length > 1024 * 1024) {
      return new Response(JSON.stringify({ error: '单个项目内容不能超过1MB' }), {
        status: 413, headers: { 'Content-Type': 'application/json' }
      });
    }

    const now = Date.now();
    const info = await env.DB.prepare(
      'UPDATE projects SET name = ?, data = ?, updated_at = ? WHERE id = ?'
    ).bind(name, data, now, id).run();

    if (info.changes === 0) {
      return new Response(JSON.stringify({ error: '项目不存在或更新失败' }), {
        status: 404, headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ success: true, updated_at: now }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: '保存项目失败' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function onRequestDelete(context) {
  const { env, params } = context;
  const { id } = params;
  try {
    const info = await env.DB.prepare('DELETE FROM projects WHERE id = ?').bind(id).run();
    
    if (info.changes === 0) {
      return new Response(JSON.stringify({ error: '项目不存在或已被删除' }), {
        status: 404, headers: { 'Content-Type': 'application/json' }
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: '删除失败' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}