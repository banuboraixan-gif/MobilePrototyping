import { NavigatorScreenParams } from '@react-navigation/native';
import { Product, Chat } from '../types';

export type BottomTabParamList = {
  Home: undefined;
  Catalog: undefined;
  ChatList: undefined;
  Events: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Personalization: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Verification: { email?: string } | undefined;
  Main: NavigatorScreenParams<BottomTabParamList> | undefined;
  Profile: undefined;
  Subscription: undefined;
  Chat: { chat: Chat };
  EmptyState: undefined;
  Feedback: undefined;
  Search: { category?: string; maxPrice?: number } | undefined;
  Filter: undefined;
  ProductDetails: { product: Product };
  Cart: undefined;
  Checkout: undefined;
  Map: undefined;
  LocationDetails: {
    place: {
      id: string;
      name: string;
      address: string;
      category: string;
      rating: string;
      x: number;
      y: number;
    };
  };
};
