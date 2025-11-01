import React, { useEffect } from "react";
import useBuilderStore from "../store/builderStore";

// Import element components
import TextElement from "../elements/TextElement";
import VideoElement from "../elements/VideoElement";
import ButtonElement from "../elements/ButtonElement";
import InputElement from "../elements/InputElement";
import ImageElement from "../elements/ImageElement";
import TabsElement from "../elements/TabsElement";
import ContainerElement from "../elements/ContainerElement";

export default function ElementRenderer({ element, onDrop }) {
  const { id, type, props = {} } = element;
  const onChangeElement = useBuilderStore((s) => s.onChangeElement);

  const renderElement = () => {
    switch (type) {
      case "button":
        return <ButtonElement {...props} onChange={(p) => onChangeElement(id, p)} />;
      case "input":
        return <InputElement {...props} onChange={(p) => onChangeElement(id, p)} />;
      case "image":
        return <ImageElement {...props} onChange={(p) => onChangeElement(id, p)} />;
      case "tabs":
        return <TabsElement {...props} onChange={(p) => onChangeElement(id, p)} />;
      case "text":
        return <TextElement {...props} onChange={(p) => onChangeElement(id, p)} />;
      case "video":
        return <VideoElement {...props} onChange={(p) => onChangeElement(id, p)} />;
      case "container":
        return (
          <ContainerElement
            id={id}
            childElements={element.children || []}
            setChildren={(children) => onChangeElement(id, { children })}
            onDrop={onDrop} // pass store's addElement callback
            layout={props.layout}
            gap={props.gap}
            padding={props.padding}
            background={props.background}
            border={props.border}
            rounded={props.rounded}
            shadow={props.shadow}
            align={props.align}
            justify={props.justify}
            gridCols={props.gridCols}
            fullWidth={props.fullWidth}
          />
        );
      default:
        return <div>Unknown element: {type}</div>;
    }
  };

  useEffect(() => {}, [props]);

  return <div style={props.style || {}}>{renderElement()}</div>;
}
