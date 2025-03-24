import myAxios from '@/utils/request';

// ai请求
export const getAi = async(data) =>{
	return myAxios.post('/api/qa/ask',data)
}