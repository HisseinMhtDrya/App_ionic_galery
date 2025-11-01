import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import './ExploreContainer.css';
const ExploreContainer = ({ name }) => {
    return (_jsxs("div", { className: "container", children: [_jsx("strong", { children: name }), _jsxs("p", { children: ["Explore ", _jsx("a", { target: "_blank", rel: "noopener noreferrer", href: "https://ionicframework.com/docs/components", children: "UI Components" })] })] }));
};
export default ExploreContainer;
