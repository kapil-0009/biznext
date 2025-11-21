import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'

const filterData = [
  { id: 0, label: "Today" },
  { id: 1, label: "Yesterday" },
  { id: 2, label: "Week" },
  { id: 3, label: "Month" },
  { id: 4, label: "Last Month" },
];

const HelpCenter = () => {

  const [selected, setSelected] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      
      <View
        style={{
          width: "90%",
          height: 60,
          borderWidth: 0.5,
          backgroundColor: '#fff',
          borderRadius: 15,
          flexDirection: 'row',
          alignItems: 'center',
          padding: 5,
        }}>
        
        {filterData.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={{
              flex: 1,
              height: '100%',
              backgroundColor: selected === item.id ? '#001082' : '#fff',
              borderRadius: 12,
              justifyContent: 'center',
              alignItems: 'center',
              marginHorizontal: 3
            }}
            onPress={() => setSelected(item.id)}
          >
            <Text style={{ color: selected === item.id ? '#fff' : '#000' }}>
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}

      </View>

    </View>
  )
}

export default HelpCenter;
