import { Tabs } from "@radix-ui/themes";

const MyApp = () => {
  return (
    <Tabs.Root defaultValue="tab1" className="w-full">
      <Tabs.List className="flex border-b border-gray-300">
        <Tabs.Trigger
          value="tab1"
          className="px-4 py-2 hover:bg-gray-100 data-[state=active]:border-b-2 data-[state=active]:border-blue-500"
        >
          Tab 1
        </Tabs.Trigger>
        <Tabs.Trigger
          value="tab2"
          className="px-4 py-2 hover:bg-gray-100 data-[state=active]:border-b-2 data-[state=active]:border-blue-500"
        >
          Tab
        </Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="tab1" className="p-4">
        This is content for tab 1
      </Tabs.Content>
      <Tabs.Content value="tab2" className="p-4">
        This is content for tab 2
      </Tabs.Content>
    </Tabs.Root>
  );
};

export default MyApp;
