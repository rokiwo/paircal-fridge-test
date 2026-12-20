// テスト用分離版（paircal-fridge-test）：本番の GitHub Gist クラウド同期を無効化
export function getDefaultCloudCredentials(): { token: string; gistId: string; defaultPass: string } {
  return {
    token: '',
    gistId: '',
    defaultPass: 'paircal-fridge-test-key-2026',
  };
}
