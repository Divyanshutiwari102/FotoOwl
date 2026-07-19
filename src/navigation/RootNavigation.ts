// src/navigation/RootNavigation.ts
import { NavigationContainerRef, ParamListBase, StackActions } from '@react-navigation/native';

let navigationRef: NavigationContainerRef<ParamListBase> | null = null;

export const setNavigatorRef = (ref: NavigationContainerRef<ParamListBase> | null) => {
  navigationRef = ref;
};

export const navigate = <RouteName extends string & keyof ParamListBase, Params>(
  name: RouteName,
  params?: ParamListBase[RouteName]
) => {
  if (navigationRef) {
    navigationRef.navigate(name as any, params as any);
  } else {
    console.warn('Navigator not ready');
  }
};

export const goBack = () => {
  if (navigationRef) {
    navigationRef.goBack();
  }
};

export const reset = (routes: { name: string; params?: any }[]) => {
  if (navigationRef) {
    navigationRef.reset({
      index: 0,
      routes: routes.map(route => ({ name: route.name, params: route.params || undefined }))
    });
  }
};

export const replace = <RouteName extends string & keyof ParamListBase, Params>(
  name: RouteName,
  params?: ParamListBase[RouteName]
) => {
  if (navigationRef) {
    // NavigationContainerRef doesn't have a direct `replace` method; use StackActions.replace via dispatch
    navigationRef.dispatch(StackActions.replace(name as any, params as any));
  } else {
    console.warn('Navigator not ready');
  }
};

export const popToTop = () => {
  if (navigationRef) {
    // NavigationContainerRef doesn't expose popToTop directly; use StackActions
    navigationRef.dispatch(StackActions.popToTop());
  }
};

export default {
  navigate,
  goBack,
  reset,
  replace,
  popToTop,
  setNavigatorRef,
};