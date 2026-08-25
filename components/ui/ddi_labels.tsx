
    interface DDILabelsProps {
        first_drug: string;
        second_drug: string;
    }
    
    function DDILabels(props: DDILabelsProps) {
        const { first_drug, second_drug} = props;
        const first_drug_target= first_drug+' target'
        const first_drug_intermediate_nodes= first_drug + ' intermediate nodes'
        const second_drug_target= second_drug + ' target'
        const second_drug_intermediate_nodes= second_drug + ' intermediate nodes'
        const common_target= 'Common target'
        const first_drug_target_relation= first_drug +'-target relation'
        const second_drug_target_relation= second_drug +'-target relation'
        const ppi_relation='PPI relation'
        return (
            <div className="ddi-legend-content">

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="22.4664" height="22.4664" fill="#177CAF"/>
                    </svg>
                    <p className="ml-3">{first_drug}</p>
                </span>

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.195221" width="22.4664" height="22.4664" fill="#A8162F"/>
                    </svg>
                    <p className="ml-3">{second_drug}</p>
                </span>

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11.2332" cy="11.6236" r="11.2332" fill="#187CAF"/>
                    </svg>
                    <p className="ml-3">{first_drug_target}</p>
                </span>

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11.2332" cy="11.8188" r="11.2332" fill="#6A9CB6"/>
                    </svg>
                    <p className="ml-3">{first_drug_intermediate_nodes}</p>
                </span>

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11.2332" cy="12.014" r="11.2332" fill="#A81630"/>
                    </svg>
                    <p className="ml-3">{second_drug_target}</p>
                </span>

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="24" viewBox="0 0 23 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11.2332" cy="12.2093" r="11.2332" fill="#AC374B"/>
                    </svg>
                    <p className="ml-3">{second_drug_intermediate_nodes}</p>
                </span>

                <span className="ddi-info flex mb-4">
                    <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="11.2332" cy="11.4045" r="11.2332" fill="#8517AA"/>
                    </svg>
                    <p className="ml-3">{common_target}</p>
                </span>

                <span className="ddi-info flex mb-4 items-center">
                    <svg width="28" height="6" viewBox="0 0 28 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.366516" width="27.8583" height="5.39193" fill="#177CAF"/>
                    </svg>
                    <p className="ml-3">{first_drug_target_relation}</p>
                 </span>

                <span className="ddi-info flex mb-4 items-center">
                    <svg width="28" height="6" viewBox="0 0 28 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.487305" width="27.8583" height="5.39193" fill="#A8162F"/>
                    </svg>
                    <p className="ml-3">{second_drug_target_relation}</p>
                </span>

                <span className="ddi-info flex mb-4 items-center">
                    <svg width="28" height="6" viewBox="0 0 28 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect y="0.608093" width="27.8583" height="5.39193" fill="#BCA009"/>
                    </svg>
                    <p className="ml-3">{ppi_relation}</p>
                </span>

            </div>
    )
}export default DDILabels;
