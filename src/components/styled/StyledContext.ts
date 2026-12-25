import { createContext, useContext } from "react";

/** True for anything drawn inside Styled mode, so shared pieces can change their look. */
export const StyledContext = createContext(false);

export const useIsStyled = () => useContext(StyledContext);
