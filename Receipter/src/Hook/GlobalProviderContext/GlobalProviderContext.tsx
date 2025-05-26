import ShiftProvider from "../LocalUseContext/CrashierShift/ShiftProvider";



const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
    return (

        <ShiftProvider>
            {children}
        </ShiftProvider>

    );
};

export default GlobalProvider;
