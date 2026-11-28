// Browser side of the Host's authenticated /api/mission-control.git route.
// The path is document-relative so the app keeps working under a mount prefix.
const ROUTE = 'api/mission-control.git'

async function post(body, signal) {
  let response
  try {
    response = await fetch(ROUTE, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      credentials: 'same-origin',
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    return { ok: false, error: 'network' }
  }
  if (response.status === 404) return { ok: false, error: 'unavailable' }
  try {
    return await response.json()
  } catch {
    return { ok: false, error: `http-${response.status}` }
  }
}

export function gitStatus(cwd, signal) {
  return post({ op: 'status', cwd }, signal)
}

export function gitSwitch(cwd, branch, create, signal) {
  return post({ op: 'switch', cwd, branch, create: Boolean(create) }, signal)
}
