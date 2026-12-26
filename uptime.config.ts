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
    {
      id: 'pastebin_worker',
      name: '剪贴板 (Pastebin Worker)',
      method: 'GET',
      target: 'https://pb.lin20061011.workers.dev',
      tooltip: 'Cloudflare Workers 在线剪贴板与文件传输',
      expectedCodes: [200],
      timeout: 10000,
    },
    {
      id: 'subs_tracker',
      name: '订阅提醒 (SubsTracker)',
      method: 'GET',
      target: 'https://subscription-manager.lin20061011.workers.dev',
      tooltip: '订阅到期提醒系统',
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
    // 如需宕机通知，取消下方注释并填入 Telegram / Bark / Webhook 配置
    // 文档: https://github.com/lyc8503/UptimeFlare/wiki/Setup-notification
    // webhook: {
    //   url: 'https://api.telegram.org/bot123456:ABCDEF/sendMessage',
    //   payloadType: 'x-www-form-urlencoded',
    //   payload: {
    //     chat_id: 12345678,
    //     text: '$MSG',
    //   },
    //   timeout: 10000,
    // },
    timeZone: 'Asia/Shanghai',
    gracePeriod: 5,
  },
}

const maintenances: MaintenanceConfig[] = []

// Don't edit this line
export { maintenances, pageConfig, workerConfig }
