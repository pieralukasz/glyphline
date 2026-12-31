import { asMarkdown } from "fumadocs-core/server";
import { TypeTable as BaseTypeTable } from "fumadocs-ui/components/type-table";
import type { ComponentProps } from "react";

/** Import it in the MDX file that uses it: search indexes only components the file imports. */
export function TypeTable(props: ComponentProps<typeof BaseTypeTable>) {
  if (!asMarkdown()) return <BaseTypeTable {...props} />;

  return (
    <table>
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>Default</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(props.type).map(([name, prop]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
            </td>
            <td>
              <code>{prop.type}</code>
            </td>
            <td>{prop.default}</td>
            <td>{prop.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
