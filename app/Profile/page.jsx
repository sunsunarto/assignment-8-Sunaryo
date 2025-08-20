"use client"
import {useState} from "react";
import { Typography, Button, Space, Divider, Flex, Slider, Switch } from 'antd';
import { EditOutlined, DeleteOutlined, CloseOutlined, StopOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

function Profile () {

    const [rows, setRows] = useState(2);
    const [expanded, setExpanded] = useState(false);

    return(
        <div className="mainCon" style={{ padding: "20px", textAlign: "center", maxWidth: "600px", margin: "0 auto"}}>
            <div className="profileName">
                <Title level={1} style={{color: "blue"}}>Sunaryo Soengkono</Title>
                <Paragraph>Hi, i'm from SMK Tri Ratna major in Computer Engineering. I have passion in Coding, Introduction to physiology and All about commercial aviation</Paragraph>
            </div>
            <Divider>Action</Divider>
            <div className="ProfileAction">
                <Space>
                    <Button  type="primary" icon={<EditOutlined />} size="large">Edit</Button>
                    <Button  type="danger" icon={<DeleteOutlined />} size="large">Delete</Button>
                    <Button  type="ghost" icon={<CloseOutlined />} size="large">Cancle</Button>
                    <Button type="disable" icon={<StopOutlined />} size="large">Disable</Button> 
                </Space>
            </div>
            <Divider>About</Divider>
            <div className="profileAbout">
                <Title style={{color: "blue", textAlign: "left"}}> About Me</Title>
                <Flex gap={16} vertical>
                    <Flex gap={16} align="center">
                        <Switch checked={expanded} onChange={() => setExpanded((c) => !c)} style={{ flex: 'none' }}/>
                            <Slider min={1} max={20} value={rows} onChange={setRows} style={{ flex: 'auto' }} />
                    </Flex>
                    <Typography.Paragraph ellipsis={{ rows, expandable: 'collapsible', expanded, onExpand: (_, info) => setExpanded(info.expanded),}} copyable>
                        {"I'm someone who finds beauty in both logic and lift. My hobbies span across the skies, the mind, and the machine—each one feeding a different part of my curiosity."}
                        {"I code not just to build, but to understand how systems think. There's something deeply satisfying about solving problems line by line, watching ideas come to life through structure and precision."}
                        {"Aviation, for me, is more than flight—it's freedom, engineering, and the poetry of altitude. I'm endlessly fascinated by aircraft design, air traffic systems, and the human stories behind every takeoff and landing."}
                        {"And then there's psychology—the invisible architecture of thought and emotion. I study it to better understand people, communication, and the subtle forces that shape behavior. It helps me connect dots between technology and humanity, between what we build and why we build it."}
                        {"Together, these interests reflect how I see the world: as a place where logic meets empathy, and where curiosity is the best kind of fuel."}
                    </Typography.Paragraph>
                </Flex>
            </div>
            <Divider>Footer</Divider>
            <div className="profileFooter">
                <Space direction="vertical" size="small" style={{ width: '100%', textAlign: 'center', marginTop: '24px' }}>
                    <Text copyable style={{ color: '#88aaff' }}>Email: Sunaryo24259@outlook.com</Text>
                    <Text editable={{ tooltip: 'Click to edit' }} style={{ color: '#88aaff' }}>"I build with logic, dream with altitude, and connect through understanding—because the most powerful systems aren't just engineered, they're empathized."</Text>
                </Space>
            </div>
        </div>
    );
}

export default Profile