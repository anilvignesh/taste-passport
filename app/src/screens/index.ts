import type { ComponentType } from 'react';
import { Building } from './Building';
import { Consent } from './Consent';
import { DishDetails } from './DishDetails';
import { EditPassport } from './EditPassport';
import { FullMenu } from './FullMenu';
import { HostMode } from './HostMode';
import { LinkApps } from './LinkApps';
import { LinkOffer } from './LinkOffer';
import { OrderSent } from './OrderSent';
import { OtpCode } from './OtpCode';
import { PassportUpdated } from './PassportUpdated';
import { PayScreen } from './PayScreen';
import { PhoneNumber } from './PhoneNumber';
import { Picks } from './Picks';
import { RateDishes } from './RateDishes';
import { Reveal } from './Reveal';
import { ScratchCards } from './ScratchCards';
import { StarterAllergies } from './StarterAllergies';
import { StarterDiet } from './StarterDiet';
import { StarterSpice } from './StarterSpice';
import { TableReview } from './TableReview';
import { TableWelcome } from './TableWelcome';
import { TasteGraphScreen } from './TasteGraphScreen';
import { Tracker } from './Tracker';
import { Tune } from './Tune';
import { WelcomeBack } from './WelcomeBack';

export const SCREENS: { id: string; title: string; Screen: ComponentType }[] = [
  { id: '1.1', title: 'Table welcome', Screen: TableWelcome },
  { id: '1.2', title: 'Welcome back', Screen: WelcomeBack },
  { id: '1.3', title: 'Phone number', Screen: PhoneNumber },
  { id: '1.4', title: 'OTP code', Screen: OtpCode },
  { id: '2.1', title: 'Taste starter — spice', Screen: StarterSpice },
  { id: '2.2', title: 'Taste starter — diet', Screen: StarterDiet },
  { id: '2.3', title: 'Taste starter — allergies', Screen: StarterAllergies },
  { id: '2.4', title: 'Link an account now?', Screen: LinkOffer },
  { id: '2.5', title: 'Consent and import', Screen: Consent },
  { id: '2.6', title: 'Building your passport', Screen: Building },
  { id: '2.7', title: 'Passport reveal', Screen: Reveal },
  { id: '2.8', title: 'Edit passport', Screen: EditPassport },
  { id: '3.1', title: 'Your 5 picks', Screen: Picks },
  { id: '3.2', title: 'Tune', Screen: Tune },
  { id: '3.3', title: 'Full menu', Screen: FullMenu },
  { id: '3.4', title: 'Dish details / add', Screen: DishDetails },
  { id: '3.5', title: 'Host mode', Screen: HostMode },
  { id: '3.6', title: 'Table review', Screen: TableReview },
  { id: '3.7', title: 'Order sent', Screen: OrderSent },
  { id: '4.1', title: 'Live tracker', Screen: Tracker },
  { id: '4.2', title: 'Make your passport smarter', Screen: LinkApps },
  { id: '4.2b', title: 'Scratch your cards', Screen: ScratchCards },
  { id: '4.3', title: 'Pay', Screen: PayScreen },
  { id: '4.4', title: 'Rate your dishes', Screen: RateDishes },
  { id: '4.5', title: 'Passport updated', Screen: PassportUpdated },
  { id: '4.6', title: 'My passport (taste graph)', Screen: TasteGraphScreen },
];
