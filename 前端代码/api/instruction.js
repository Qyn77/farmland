import request from '@/utils/request';

// ai请求
export const getAi = async (data) => {
	return request.post('/api/qa/ask', data, {
		showLoading: true,
		loadingText: 'AI思考中...',
		timeout: 60000 // AI请求可能需要更长的超时时间
	});
}