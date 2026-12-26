// Don't edit this line
import { MaintenanceConfig, PageConfig, WorkerConfig } from './types/config'

const pageConfig: PageConfig = {
  // Title for your status page
  title: "Lin's Status Page",
  // Links shown at the header of your status page
  links: [
    { link: 'https://github.com/linqinyyt', label: 'GitHub' },
  ],
}

const workerConfig: WorkerConfig = {
  // Define all your monitors here
  // 注意：同 Cloudflare 账号下的 *.workers.dev 不能由同账号 Worker 直接 fetch（会返回 404），
  // Pages、外部网站、国内服务器 / Azure 节点的 HTTP 或 TCP_PING 均可正常监控。
  monitors: [
    {
      id: 'cloudflare_imgbed',
      name: '图床 (CloudFlare-ImgBed)',
      method: 'GET',
      target: 'https://cloudflare-imgbed-e3h.pages.dev',
      tooltip: 'Cloudflare Pages 图床服务',
      expectedCodes: [200],
      timeout: 10000,
    },
    // 如需监控国内服务器或 Azure 节点，取消下方注释并修改 IP:端口：
    // {
    //   id: 'cn_server_tcp',
    //   name: '国内服务器',
    //   method: 'TCP_PING',
    //   target: '你的服务器IP:22',
    //   tooltip: '国内服务器端口连通性',
    //   timeout: 5000,
    // },
  ],
  notification: {
    webhook: {
      url: 'https://api.resend.com/emails',
      method: 'POST',
      headers: {
        // 真实 Key 存在 GitHub Secrets (RESEND_API_KEY)，构建时自动注入，不暴露在公开仓库中
        Authorization: 'Bearer __RESEND_API_KEY__',
      },
      payloadType: 'json',
      payload: {
        from: 'UptimeFlare <onboarding@resend.dev>',
        to: 'z1304572@gmail.com',
        subject: 'UptimeFlare 服务状态通知',
        text: '$MSG',
      },
      timeout: 10000,
    },
    timeZone: 'Asia/Shanghai',
    gracePeriod: 5,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
