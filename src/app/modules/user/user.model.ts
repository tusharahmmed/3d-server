import { getFirestore } from '../../../infra/firebase';

export const UserModel = getFirestore().collection('users');
