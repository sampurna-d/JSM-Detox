import React from 'react';
import { Text, SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';
import { useOrders } from '../context/orders';
import { MenuItem } from '../components/MenuItem';

export const OrdersScreen = () => {
  const {
    state: { orders },
  } = useOrders();

  return (
    <SafeAreaView style={styles.screen} testID="orders-screen">
      <Text style={styles.header} testID="orders-header">Orders</Text>
      <ScrollView testID="orders-scroll-view">
        {orders.map(order => (
          <View key={order.id} style={styles.order} testID={`order-item-${order.id}`}>
            <View>
              <Text style={styles.dateText} testID={`order-date-${order.id}`}>Ordered: {order.date}</Text>
            </View>
            <MenuItem item={order.item}>
              <View style={StyleSheet.flatten([styles.row, styles.space])}>
                <Text style={styles.orderInfo} testID={`order-size-${order.id}`}>Size: {order.size}</Text>
                <Text style={styles.orderInfo} testID={`order-total-${order.id}`}>Total: {order.total}</Text>
                <Text style={styles.orderInfo} testID={`order-status-${order.id}`}>Status: {order.status}</Text>
              </View>
            </MenuItem>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#f5f5f5',
  },
  row: {
    flexDirection: 'row',
  },
  space: {
    marginVertical: 8,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    padding: 16,
    textAlign: 'center',
  },
  order: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
  },
  orderInfo: {
    marginRight: 8,
    fontWeight: '500',
  },
  dateText: {
    textAlign: 'center',
    fontWeight: '500',
    fontStyle: 'italic',
  },
});
