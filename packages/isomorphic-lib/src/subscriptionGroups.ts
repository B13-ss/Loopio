import { ChannelType } from "./types";
export const getDefaultSubscriptionGroup = ({ channel, subscriptionGroups }: { channel: ChannelType; subscriptionGroups: Array<{ id: string; channel: ChannelType; isDefault?: boolean }> }) => subscriptionGroups.find((sg) => sg.channel === channel && sg.isDefault) ?? subscriptionGroups.find((sg) => sg.channel === channel);
