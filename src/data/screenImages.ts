import { ImageSourcePropType } from 'react-native';

export const screenImages = {
  onboarding: require('../../assets/images/onboarding.jpg'),
  login: require('../../assets/images/login.jpg'),
};

export const eventImages: Record<string, ImageSourcePropType> = {
  '1': require('../../assets/images/conference.jpg'),
  '2': require('../../assets/images/workshop.jpg'),
  '3': require('../../assets/images/meetup.jpg'),
  '4': require('../../assets/images/research.jpg'),
};

export const avatarImages: Record<string, ImageSourcePropType> = {
  'Brandon Davis': require('../../assets/images/brandon.jpg'),
  'Emma Wilson': require('../../assets/images/emma.jpg'),
  'James Smith': require('../../assets/images/james.jpg'),
  'Olivia Brown': require('../../assets/images/olivia.jpg'),
  'Daniel Lee': require('../../assets/images/daniel.jpg'),
};

export const placeImages: Record<string, ImageSourcePropType> = {
  'Central Park': require('../../assets/images/park.jpg'),
  'Creative Hub': require('../../assets/images/workspace.jpg'),
  'City Cafe': require('../../assets/images/cafe.jpg'),
};
