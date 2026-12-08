export async function onRequestGet(context) {
  const { env } = context;
  try {
    const { results } = await env.DB.prepare(
      `SELECT id, name, created_at, updated_at, length(data) as size 
       FROM projects 
       ORDER BY updated_at DESC 
       LIMIT 200`
    ).all();
    
    return new Response(JSON.stringify({ projects: results }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: '获取项目列表失败，请稍后重试' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;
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
    
    const dataSize = new TextEncoder().encode(data).length;
    if (dataSize > 1024 * 1024) {
      return new Response(JSON.stringify({ error: '单个项目内容不能超过1MB' }), {
        status: 413, headers: { 'Content-Type': 'application/json' }
      });
    }

    // 校验数量
    const countRes = await env.DB.prepare('SELECT count(*) as count FROM projects').first();
    if (countRes.count >= 200) {
      return new Response(JSON.stringify({ error: '项目数量已达上限（200个），请先清理旧项目' }), {
        status: 409, headers: { 'Content-Type': 'application/json' }
      });
    }

    const id = crypto.randomUUID();
    const now = Date.now();

    await env.DB.prepare(
      'INSERT INTO projects (id, name, data, created_at, updated_at) VALUES (?, ?, ?, ?, ?)'
    ).bind(id, name, data, now, now).run();

    return new Response(JSON.stringify({ id, name }), {
      status: 201, headers: { 'Content-Type': 'application/json' }
    });

  } catch (err) {
    return new Response(JSON.stringify({ error: '新建项目失败，服务器错误' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}

export async function onRequestDelete(context) {
  const { request, env } = context;
  try {
    const body = await request.json();
    if (body.confirm !== 'DELETE_ALL') {
      return new Response(JSON.stringify({ error: '无效的确认参数' }), {
        status: 400, headers: { 'Content-Type': 'application/json' }
      });
    }

    await env.DB.prepare('DELETE FROM projects').run();

    return new Response(JSON.stringify({ success: true }), {
      status: 200, headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: '清空项目失败' }), {
      status: 500, headers: { 'Content-Type': 'application/json' }
    });
  }
}